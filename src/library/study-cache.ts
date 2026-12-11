import { ContentError } from "../content/contracts";
import { githubSource } from "../content/github-source";
import { validateFlashcards } from "../content/flashcards";
import { parseContentJson } from "../content/parse-json";
import { validateLearningDocument } from "../content/racs-structure";
import { validateTheoryMarkdown } from "../content/theory-markdown";
import {
  accessInterval,
  cacheManifest,
  cacheResource,
  cacheTables,
  withCacheBudget,
  writeCache,
} from "./content-cache";
import type { LibraryReference } from "./contracts";
import { db, generationKey, validatorVersion } from "./library-database";
import type { ManifestCache, ResourceCache } from "./library-database";
import { readStudy } from "./read-study";
import type { StudyCache } from "./read-study";
import type { StudySelection } from "./study-routes";

export type CacheAccess = {
  manifest?: ManifestCache;
  resources: Map<string, ResourceCache>;
};

function unavailable(path: string) {
  return new ContentError(
    "RACS-REF-001",
    "O recurso não está disponível no cache local.",
    path,
  );
}

function readers(
  reference: LibraryReference,
  access: CacheAccess,
  remote?: ReturnType<typeof recoverySource>,
): StudyCache {
  const { snapshotKey } = reference;
  const now = Date.now();
  const manifestPath = "repoacademy.json";
  async function local<T>(
    path: string,
    validate: (payload: unknown) => T,
    type: ResourceCache["resourceType"],
    localOnly: boolean,
  ) {
    const isManifest = path === manifestPath && type === "json";
    const record = isManifest
      ? await db.manifestCache.get(snapshotKey)
      : await db.resourceCache.get([snapshotKey, path]);
    if (record?.validatorVersion === validatorVersion) {
      try {
        if ("manifest" in record) {
          const validated = validate(record.manifest);
          access.manifest = record;
          return { validated };
        }
        if (record.resourceType === type) {
          const validated = validate(record.payload);
          access.resources.set(path, record);
          return { validated };
        }
      } catch (error) {
        if (!(error instanceof ContentError)) throw error;
      }
    }
    if (!remote || localOnly) throw unavailable(path);
    const download = await remote.read(
      path,
      isManifest
        ? 256 * 1024
        : type === "markdown"
          ? 512 * 1024
          : 2 * 1024 * 1024,
    );
    return {
      download,
      validated: validate(
        type === "json" ? parseContentJson(download.text, path) : download.text,
      ),
    };
  }

  return {
    async readDocument(kind, path, id, localOnly = false) {
      if ((path === manifestPath) !== (kind === "manifest"))
        throw unavailable(path);
      const { download, validated } = await local(
        path,
        (payload) => {
          const document = validateLearningDocument(kind, payload, path, id);
          if (
            kind === "manifest" &&
            (document.schemaVersion !== reference.schemaVersion ||
              document.contentVersion !== reference.contentVersion)
          ) {
            throw new ContentError(
              "RACS-VER-002",
              "O manifesto não corresponde à revisão salva.",
              path,
            );
          }
          return document;
        },
        "json",
        localOnly,
      );
      if (download && remote) {
        if (kind === "manifest")
          remote.manifest = cacheManifest(
            snapshotKey,
            validated,
            reference.schemaVersion,
            download.byteLength,
            now,
          );
        else
          remote.resources.set(
            path,
            cacheResource(
              snapshotKey,
              {
                path,
                type: "json",
                payload: validated,
                byteLength: download.byteLength,
              },
              now,
            ),
          );
      }
      return validated;
    },
    async readFlashcards(path) {
      if (path === manifestPath) throw unavailable(path);
      const { download, validated } = await local(
        path,
        (payload) => validateFlashcards(payload, path),
        "json",
        false,
      );
      if (download && remote)
        remote.resources.set(
          path,
          cacheResource(
            snapshotKey,
            {
              path,
              type: "json",
              payload: validated,
              byteLength: download.byteLength,
            },
            now,
          ),
        );
      return validated.flashcards;
    },
    async readMarkdown(path) {
      if (path === manifestPath) throw unavailable(path);
      const { download, validated } = await local(
        path,
        (payload) => {
          if (typeof payload !== "string") throw unavailable(path);
          return validateTheoryMarkdown(payload, path);
        },
        "markdown",
        false,
      );
      if (download && remote)
        remote.resources.set(
          path,
          cacheResource(
            snapshotKey,
            {
              path,
              type: "markdown",
              payload: validated,
              byteLength: download.byteLength,
            },
            now,
          ),
        );
      return validated;
    },
  };
}

function recoverySource(reference: LibraryReference, signal: AbortSignal) {
  const source = githubSource(fetch, reference);
  const address = `https://github.com/${reference.owner}/${reference.repository}`;
  let identity: ReturnType<typeof source.resolve> | undefined;
  const inFlight = new Set<Promise<unknown>>();
  const downloads = new Map<
    string,
    Promise<{ text: string; byteLength: number }>
  >();
  let bytes = 0;
  async function read(path: string, limit: number) {
    signal.throwIfAborted();
    const snapshot = await (identity ??= source.resolve(address, signal));
    // Resolve the identity before admitting each download to the bounded queue.
    while (inFlight.size >= 4) await Promise.race(inFlight);
    signal.throwIfAborted();
    const pending = source.read(snapshot, path, limit, signal).then((text) => {
      const byteLength = new TextEncoder().encode(text).byteLength;
      bytes += byteLength;
      if (bytes > 50 * 1024 * 1024) {
        throw new ContentError(
          "RACS-LIM-001",
          "A recuperação excede o limite de bytes.",
          path,
        );
      }
      return { text, byteLength };
    });
    inFlight.add(pending);
    try {
      return await pending;
    } finally {
      inFlight.delete(pending);
    }
  }
  return {
    manifest: undefined as ManifestCache | undefined,
    resources: new Map<string, ResourceCache>(),
    read(path: string, limit: number) {
      const key = JSON.stringify([path, limit]);
      const pending = downloads.get(key) ?? read(path, limit);
      downloads.set(key, pending);
      return pending;
    },
  };
}

export function localStudy(
  reference: LibraryReference,
  selection: StudySelection,
  access: CacheAccess,
) {
  return readStudy(reference, selection, readers(reference, access));
}

export async function touchStudyCache({ manifest, resources }: CacheAccess) {
  const now = Date.now();
  const stale = [...resources.values()].filter(
    (row) => now - row.lastAccessedAt >= accessInterval,
  );
  const staleManifest =
    manifest && now - manifest.lastAccessedAt >= accessInterval
      ? manifest
      : undefined;
  if (!stale.length && !staleManifest) return;
  await db.transaction("rw", db.manifestCache, db.resourceCache, async () => {
    if (staleManifest) {
      const latest = await db.manifestCache.get(staleManifest.snapshotKey);
      if (latest && now - latest.lastAccessedAt >= accessInterval)
        await db.manifestCache.update(latest.snapshotKey, {
          lastAccessedAt: now,
        });
    }
    const keys = stale.map(
      ({ snapshotKey, resourcePath }): [string, string] => [
        snapshotKey,
        resourcePath,
      ],
    );
    const latest = await db.resourceCache.bulkGet(keys);
    await Promise.all(
      latest
        .filter((row) => row && now - row.lastAccessedAt >= accessInterval)
        .map(
          (row) =>
            row &&
            db.resourceCache.update([row.snapshotKey, row.resourcePath], {
              lastAccessedAt: now,
            }),
        ),
    );
  });
}

export async function recoverStudy(
  snapshotKey: string,
  selection: StudySelection,
  signal: AbortSignal,
) {
  const [reference, entry, generation] = await db.transaction(
    "r",
    db.contentReferences,
    db.libraryEntries,
    db.systemMetadata,
    () =>
      Promise.all([
        db.contentReferences.get(snapshotKey),
        db.libraryEntries.get(snapshotKey),
        db.systemMetadata.get(generationKey),
      ]),
  );
  if (!reference || entry?.status !== "active") {
    throw new ContentError(
      "LIB-CHANGED",
      "A inclusão mudou. Abra o conteúdo novamente pela biblioteca.",
    );
  }
  const controller = new AbortController();
  const activeSignal = AbortSignal.any([signal, controller.signal]);
  const remote = recoverySource(reference, activeSignal);
  const access: CacheAccess = { resources: new Map() };
  try {
    const result = await readStudy(
      reference,
      selection,
      readers(reference, access, remote),
    );
    if (result.kind === "unavailable") throw unavailable("repoacademy.json");
    await withCacheBudget((budget) =>
      db.transaction("rw", [db.libraryEntries, ...cacheTables], async () => {
        const [current, currentGeneration] = await Promise.all([
          db.libraryEntries.get(snapshotKey),
          db.systemMetadata.get(generationKey),
        ]);
        activeSignal.throwIfAborted();
        if (
          current?.status !== "active" ||
          current.recordVersion !== entry.recordVersion ||
          currentGeneration?.value !== generation?.value
        ) {
          throw new ContentError(
            "LIB-CHANGED",
            "A inclusão mudou. Abra o conteúdo novamente pela biblioteca.",
          );
        }
        const cached = [...access.resources.values()];
        const keys = cached.map(({ resourcePath }): [string, string] => [
          snapshotKey,
          resourcePath,
        ]);
        const [manifest, resources] = await Promise.all([
          access.manifest && db.manifestCache.get(snapshotKey),
          db.resourceCache.bulkGet(keys),
        ]);
        // Keep files already validated for this view if another writer evicted them during the download.
        const displaced = cached.filter((_, index) => !resources[index]);
        await writeCache(
          {
            snapshotKey,
            manifest:
              remote.manifest ?? (manifest ? undefined : access.manifest),
            resources: [
              ...remote.resources.values(),
              ...displaced.filter(
                (row) => !remote.resources.has(row.resourcePath),
              ),
            ],
          },
          budget,
        );
        activeSignal.throwIfAborted();
      }),
    );
    if (
      result.kind === "lesson" &&
      (result.theoryMissing ||
        result.videos.some((video) => video.transcript && !video.caption))
    ) {
      throw new ContentError(
        "RACS-REF-001",
        "Parte dos arquivos continua indisponível. Tente recuperar novamente.",
      );
    }
  } finally {
    controller.abort();
  }
}
