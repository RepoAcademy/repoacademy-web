import Dexie, { liveQuery } from "dexie";
import type { Table } from "dexie";
import type { CatalogCache } from "../catalog/contracts";
import { ContentError } from "../content/contracts";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import { contentIdentity } from "./contracts";
import type {
  ImportStatus,
  LibraryEntry,
  LibraryItem,
  LibraryReference,
  LibraryRepository,
} from "./contracts";

export const validatorVersion = "racs-0a5d55c-theory-v1";
const cacheLimit = 200 * 1024 * 1024;
const generationKey = "dataGenerationId";
const cacheSizeKey = "contentCacheBytes";

interface ManifestCache {
  snapshotKey: string;
  manifest: SnapshotInspection["manifest"];
  schemaVersion: string;
  validatorVersion: string;
  validatedAt: number;
  lastAccessedAt: number;
  byteLength: number;
}

interface ResourceCache {
  snapshotKey: string;
  resourcePath: string;
  resourceType: "json" | "markdown";
  mediaType: "application/json" | "text/markdown";
  payload: SnapshotInspection["resources"][number]["payload"];
  byteLength: number;
  fetchedAt: number;
  validatedAt: number;
  lastAccessedAt: number;
  validatorVersion: string;
}

class LibraryDatabase extends Dexie {
  declare contentReferences: Table<LibraryReference, string>;
  declare libraryEntries: Table<LibraryEntry, string>;
  declare manifestCache: Table<ManifestCache, string>;
  declare resourceCache: Table<ResourceCache, [string, string]>;
  declare catalogCache: Table<CatalogCache, string>;
  declare systemMetadata: Table<
    { key: string; value: string | number },
    string
  >;

  constructor() {
    super("repoacademy", { cache: "disabled" });
    this.version(1).stores({
      contentReferences:
        "snapshotKey, &[contentKey+contentVersion], contentKey",
      libraryEntries: "snapshotKey, status",
      manifestCache: "snapshotKey, lastAccessedAt",
      resourceCache:
        "[snapshotKey+resourcePath], snapshotKey, lastAccessedAt, [resourceType+lastAccessedAt]",
      systemMetadata: "key",
    });
    this.version(2).stores({ catalogCache: "catalogKey" });
  }
}

export const db = new LibraryDatabase();

async function classify(inspection: SnapshotInspection): Promise<ImportStatus> {
  const { snapshotKey, contentKey } = contentIdentity(inspection);
  const atVersion = await db.contentReferences
    .where("[contentKey+contentVersion]")
    .equals([contentKey, inspection.contentVersion])
    .first();
  if (atVersion && atVersion.snapshotKey !== snapshotKey) return "conflict";
  const existing = await db.libraryEntries.get(snapshotKey);
  if (existing) return existing.status;
  return (await db.contentReferences
    .where("contentKey")
    .equals(contentKey)
    .first())
    ? "another-version"
    : "new";
}

async function cache(
  inspection: SnapshotInspection,
  snapshotKey: string,
  now: number,
) {
  const oldManifest = await db.manifestCache.get(snapshotKey);
  let replaced = oldManifest?.byteLength ?? 0;
  await db.resourceCache
    .where("snapshotKey")
    .equals(snapshotKey)
    .each((record) => {
      replaced += record.byteLength;
    });
  const count = await db.systemMetadata.get(cacheSizeKey);
  const current = typeof count?.value === "number" ? count.value : 0;
  const incoming = inspection.resources.reduce(
    (sum, resource) => sum + resource.byteLength,
    inspection.manifestBytes,
  );
  const bytes = Math.max(0, current - replaced) + incoming;
  if (bytes > cacheLimit) {
    throw new ContentError(
      "RACS-LIM-001",
      "A biblioteca atingiu o limite do cache local.",
    );
  }
  await db.manifestCache.put({
    snapshotKey,
    manifest: inspection.manifest,
    schemaVersion: inspection.schemaVersion,
    validatorVersion,
    validatedAt: now,
    lastAccessedAt: now,
    byteLength: inspection.manifestBytes,
  });
  await db.resourceCache.bulkPut(
    inspection.resources.map((resource) => ({
      snapshotKey,
      resourcePath: resource.path,
      resourceType: resource.type,
      mediaType:
        resource.type === "json" ? "application/json" : "text/markdown",
      payload: resource.payload,
      byteLength: resource.byteLength,
      fetchedAt: now,
      validatedAt: now,
      lastAccessedAt: now,
      validatorVersion,
    })),
  );
  await db.systemMetadata.put({ key: cacheSizeKey, value: bytes });
}

export const library: LibraryRepository = {
  generation: () =>
    db.transaction("rw", db.systemMetadata, async () => {
      const previous = await db.systemMetadata.get(generationKey);
      if (typeof previous?.value === "string") return previous.value;
      const value = crypto.randomUUID();
      await db.systemMetadata.add({ key: generationKey, value });
      return value;
    }),

  classify: (inspection) =>
    db.transaction("r", [db.contentReferences, db.libraryEntries], () =>
      classify(inspection),
    ),

  save: ({ generation, inspection, status }) =>
    db.transaction(
      "rw",
      [
        db.contentReferences,
        db.libraryEntries,
        db.manifestCache,
        db.resourceCache,
        db.systemMetadata,
      ],
      async () => {
        const current = await db.systemMetadata.get(generationKey);
        if (current?.value !== generation) {
          throw new ContentError(
            "LIB-CHANGED",
            "Os dados locais mudaram. Verifique o conteúdo novamente.",
          );
        }
        const state = await classify(inspection);
        if (state === "active") return "existing";
        if (state === "conflict") {
          throw new ContentError(
            "LIB-CONFLICT",
            "A biblioteca já tem essa versão com outra revisão.",
          );
        }
        if (state !== status) {
          throw new ContentError(
            "LIB-CHANGED",
            "A biblioteca mudou. Verifique o conteúdo novamente.",
          );
        }
        const now = Date.now();
        const { snapshotKey, contentKey } = contentIdentity(inspection);
        const previous = await db.libraryEntries.get(snapshotKey);
        if (!previous) {
          const { provider, repositoryId, owner, repository, sha } =
            inspection.snapshot;
          const {
            contentId,
            schemaVersion,
            contentVersion,
            title,
            description,
            language,
            authors,
            license,
          } = inspection;
          await db.contentReferences.add({
            snapshotKey,
            contentKey,
            provider,
            repositoryId,
            owner,
            repository,
            commitSha: sha,
            contentId,
            schemaVersion,
            contentVersion,
            title,
            description,
            language,
            authors,
            license,
            firstImportedAt: now,
          });
        }
        await cache(inspection, snapshotKey, now);
        if (previous) {
          const reactivated: LibraryEntry = {
            snapshotKey,
            status: "active",
            addedAt: previous.addedAt,
            reactivatedAt: now,
            recordVersion: previous.recordVersion + 1,
          };
          await db.libraryEntries.put(reactivated);
          return "restored";
        }
        await db.libraryEntries.add({
          snapshotKey,
          status: "active",
          addedAt: now,
          recordVersion: 1,
        });
        return "added";
      },
    ),

  remove: (entry) =>
    db.transaction("rw", db.libraryEntries, async () => {
      const current = await db.libraryEntries.get(entry.snapshotKey);
      if (
        !current ||
        current.status !== "active" ||
        current.recordVersion !== entry.recordVersion
      ) {
        throw new ContentError(
          "LIB-CHANGED",
          "A biblioteca mudou. Revise a lista e tente novamente.",
        );
      }
      await db.libraryEntries.put({
        ...current,
        status: "removed",
        removedAt: Date.now(),
        recordVersion: entry.recordVersion + 1,
      });
    }),

  observe(next, error) {
    const subscription = liveQuery(() =>
      db.transaction(
        "r",
        [db.contentReferences, db.libraryEntries],
        async () => {
          const entries = await db.libraryEntries.toArray();
          const references = await db.contentReferences.bulkGet(
            entries.map((entry) => entry.snapshotKey),
          );
          return entries
            .map((entry, index): LibraryItem => {
              const reference = references[index];
              if (!reference)
                throw new ContentError(
                  "LIB-CHANGED",
                  "Não foi possível ler toda a biblioteca.",
                );
              return { reference, entry };
            })
            .sort(
              (a, b) =>
                (b.entry.reactivatedAt ?? b.entry.addedAt) -
                  (a.entry.reactivatedAt ?? a.entry.addedAt) ||
                a.reference.title.localeCompare(b.reference.title, "pt-BR") ||
                a.entry.snapshotKey.localeCompare(b.entry.snapshotKey),
            );
        },
      ),
    ).subscribe({ next, error });
    return () => subscription.unsubscribe();
  },
};
