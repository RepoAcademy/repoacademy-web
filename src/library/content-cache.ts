import { liveQuery } from "dexie";
import { cacheLock } from "./cache-in-use";
import { ContentError } from "../content/contracts";
import type {
  InspectedResource,
  SnapshotInspection,
} from "../content/inspect-snapshot";
import { db, validatorVersion } from "./library-database";
import type { ManifestCache, ResourceCache } from "./library-database";

const cacheLimit = 200 * 1024 * 1024;
const cacheSizeKey = "contentCacheBytes";
export const accessInterval = 5 * 60 * 1000;
export const cacheTables = [
  db.manifestCache,
  db.resourceCache,
  db.systemMetadata,
];

interface CacheBatch {
  snapshotKey: string;
  manifest?: ManifestCache;
  resources: ResourceCache[];
}

interface Budget {
  headroom: number;
  retry: boolean;
}

export function cacheResource(
  snapshotKey: string,
  { path, type, payload, byteLength }: InspectedResource,
  now: number,
): ResourceCache {
  return {
    snapshotKey,
    resourcePath: path,
    resourceType: type,
    mediaType: type === "json" ? "application/json" : "text/markdown",
    payload,
    byteLength,
    fetchedAt: now,
    validatedAt: now,
    lastAccessedAt: now,
    validatorVersion,
  };
}

export function cacheManifest(
  snapshotKey: string,
  manifest: ManifestCache["manifest"],
  schemaVersion: string,
  byteLength: number,
  now: number,
): ManifestCache {
  return {
    snapshotKey,
    manifest,
    schemaVersion,
    byteLength,
    validatedAt: now,
    lastAccessedAt: now,
    validatorVersion,
  };
}

export function cacheBatch(
  snapshotKey: string,
  inspection: SnapshotInspection,
  now: number,
): CacheBatch {
  return {
    snapshotKey,
    manifest: cacheManifest(
      snapshotKey,
      inspection.manifest,
      inspection.schemaVersion,
      inspection.manifestBytes,
      now,
    ),
    resources: inspection.resources.map((resource) =>
      cacheResource(snapshotKey, resource, now),
    ),
  };
}

function quotaError(error: unknown): boolean {
  return (
    error instanceof Error &&
    (error.name === "QuotaExceededError" ||
      ("inner" in error && quotaError(error.inner)) ||
      ("failures" in error &&
        Array.isArray(error.failures) &&
        error.failures.some(quotaError)))
  );
}

export async function withCacheBudget<T>(
  operation: (budget: Budget) => Promise<T>,
) {
  const estimate = await navigator.storage?.estimate?.().catch(() => undefined);
  const { quota, usage } = estimate ?? {};
  const headroom =
    typeof quota === "number" && typeof usage === "number" && quota > 0
      ? Math.floor(quota * 0.8) - usage
      : Infinity;
  try {
    return await operation({ headroom, retry: false });
  } catch (error) {
    if (!quotaError(error)) throw error;
    return operation({ headroom, retry: true });
  }
}

async function evict(
  required: number,
  requested: number,
  protectedSnapshot: string,
) {
  const removed = new Set(
    await db.libraryEntries.where("status").equals("removed").primaryKeys(),
  );
  const candidates: {
    key: string | [string, string];
    priority: number;
    accessed: number;
    bytes: number;
  }[] = [];
  await db.resourceCache.each((record) => {
    if (record.snapshotKey === protectedSnapshot) return;
    const priority =
      record.validatorVersion !== validatorVersion
        ? 0
        : removed.has(record.snapshotKey)
          ? 1
          : record.resourceType === "markdown"
            ? 2
            : 3;
    candidates.push({
      key: [record.snapshotKey, record.resourcePath],
      priority,
      accessed: record.lastAccessedAt,
      bytes: record.byteLength,
    });
  });
  await db.manifestCache.each((record) => {
    if (record.snapshotKey === protectedSnapshot) return;
    const priority =
      record.validatorVersion !== validatorVersion
        ? 0
        : removed.has(record.snapshotKey)
          ? 1
          : 4;
    candidates.push({
      key: record.snapshotKey,
      priority,
      accessed: record.lastAccessedAt,
      bytes: record.byteLength,
    });
  });
  candidates.sort((a, b) => a.priority - b.priority || a.accessed - b.accessed);
  const resources: [string, string][] = [];
  const manifests: string[] = [];
  let freed = 0;
  for (const candidate of candidates) {
    if (freed >= requested) break;
    if (typeof candidate.key === "string") manifests.push(candidate.key);
    else resources.push(candidate.key);
    freed += candidate.bytes;
  }
  if (freed < required) {
    throw new ContentError(
      "RACS-LIM-001",
      "A biblioteca atingiu o limite do cache local.",
    );
  }
  await Promise.all([
    db.resourceCache.bulkDelete(resources),
    db.manifestCache.bulkDelete(manifests),
  ]);
  return freed;
}

// Call inside a write transaction covering cacheTables and libraryEntries.
export async function writeCache(batch: CacheBatch, budget: Budget) {
  const { snapshotKey, manifest, resources } = batch;
  const keys = resources.map(({ resourcePath }): [string, string] => [
    snapshotKey,
    resourcePath,
  ]);
  const [count, oldManifest, oldResources] = await Promise.all([
    db.systemMetadata.get(cacheSizeKey),
    manifest && db.manifestCache.get(snapshotKey),
    db.resourceCache.bulkGet(keys),
  ]);
  const incoming = resources.reduce(
    (sum, row) => sum + row.byteLength,
    manifest?.byteLength ?? 0,
  );
  if (!incoming) return;
  const replaced = oldResources.reduce(
    (sum, row) => sum + (row?.byteLength ?? 0),
    oldManifest?.byteLength ?? 0,
  );
  const current = typeof count?.value === "number" ? count.value : 0;
  const next = Math.max(0, current - replaced) + incoming;
  const required = Math.max(
    0,
    next - cacheLimit,
    incoming - replaced - budget.headroom,
  );
  const requested = Math.max(required, budget.retry ? incoming : 0);
  const freed = requested ? await evict(required, requested, snapshotKey) : 0;
  await Promise.all([
    manifest && db.manifestCache.put(manifest),
    db.resourceCache.bulkPut(resources),
    db.systemMetadata.put({
      key: cacheSizeKey,
      value: Math.max(0, next - freed),
    }),
  ]);
}

export function observeCacheSize() {
  return liveQuery(async () => {
    const bytes = await db.systemMetadata.get(cacheSizeKey);
    return typeof bytes?.value === "number" ? bytes.value : 0;
  });
}

export async function clearDownloadedCache() {
  if (!navigator.locks) {
    throw new ContentError(
      "CACHE-LOCK",
      "Este navegador não permite verificar se o cache está em uso em outra aba.",
    );
  }
  return navigator.locks.request(
    cacheLock,
    { ifAvailable: true },
    async (lock) => {
      if (!lock) {
        throw new ContentError(
          "CACHE-IN-USE",
          "Feche as telas de estudo ou revisão em outras abas antes de limpar o cache.",
        );
      }
      await db.transaction(
        "rw",
        [...cacheTables, db.catalogCache],
        async () => {
          await Promise.all([
            db.manifestCache.clear(),
            db.resourceCache.clear(),
            db.catalogCache.clear(),
            db.systemMetadata.put({ key: cacheSizeKey, value: 0 }),
          ]);
        },
      );
    },
  );
}
