import { liveQuery } from "dexie";
import {
  cacheBatch,
  cacheTables,
  withCacheBudget,
  writeCache,
} from "./content-cache";
import { bumpDataRevision, db, generationKey } from "./library-database";
import { ContentError } from "../content/contracts";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import { contentIdentity } from "./contracts";
import type {
  ImportStatus,
  LibraryEntry,
  LibraryItem,
  LibraryRepository,
} from "./contracts";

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
    withCacheBudget((budget) =>
      db.transaction(
        "rw",
        [db.contentReferences, db.libraryEntries, ...cacheTables],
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
          await writeCache(cacheBatch(snapshotKey, inspection, now), budget);
          if (previous) {
            const reactivated: LibraryEntry = {
              snapshotKey,
              status: "active",
              addedAt: previous.addedAt,
              reactivatedAt: now,
              recordVersion: previous.recordVersion + 1,
            };
            await db.libraryEntries.put(reactivated);
            await bumpDataRevision();
            return "restored";
          }
          await db.libraryEntries.add({
            snapshotKey,
            status: "active",
            addedAt: now,
            recordVersion: 1,
          });
          await bumpDataRevision();
          return "added";
        },
      ),
    ),

  remove: (entry, generation) =>
    db.transaction("rw", db.libraryEntries, db.systemMetadata, async () => {
      const [current, activeGeneration] = await Promise.all([
        db.libraryEntries.get(entry.snapshotKey),
        db.systemMetadata.get(generationKey),
      ]);
      if (
        activeGeneration?.value !== generation ||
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
      await bumpDataRevision();
    }),

  observe(next, error) {
    const subscription = liveQuery(() =>
      db.transaction(
        "r",
        [db.contentReferences, db.libraryEntries, db.systemMetadata],
        async () => {
          const [entries, activeGeneration] = await Promise.all([
            db.libraryEntries.toArray(),
            db.systemMetadata.get(generationKey),
          ]);
          if (!entries.length) return [];
          const generation = activeGeneration?.value;
          if (typeof generation !== "string")
            throw new ContentError(
              "LIB-CHANGED",
              "Não foi possível ler a geração da biblioteca.",
            );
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
              return { reference, entry, generation };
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
