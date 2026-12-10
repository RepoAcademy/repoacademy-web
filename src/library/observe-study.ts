import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import { db, validatorVersion } from "./indexed-library";
import { readStudy } from "./read-study";
import type { StudyResult } from "./read-study";
import type { StudySelection } from "./study-routes";

export function observeStudy(
  snapshotKey: string,
  selection: StudySelection,
  next: (result: StudyResult) => void,
  error: () => void,
) {
  const subscription = liveQuery(() =>
    db.transaction(
      "r",
      [
        db.contentReferences,
        db.libraryEntries,
        db.manifestCache,
        db.resourceCache,
      ],
      async (): Promise<StudyResult> => {
        const [reference, entry] = await Promise.all([
          db.contentReferences.get(snapshotKey),
          db.libraryEntries.get(snapshotKey),
        ]);
        if (!reference || !entry)
          return { kind: "unavailable", reason: "absent" };
        if (entry.status !== "active")
          return { kind: "unavailable", reason: "removed" };
        const manifest = await db.manifestCache.get(snapshotKey);
        if (!manifest || manifest.validatorVersion !== validatorVersion) {
          return { kind: "unavailable", reason: "cache" };
        }
        async function resource(path: string, type: "json" | "markdown") {
          const record = await db.resourceCache.get([snapshotKey, path]);
          if (
            !record ||
            record.validatorVersion !== validatorVersion ||
            record.resourceType !== type
          ) {
            throw new ContentError(
              "RACS-REF-001",
              "O recurso não está disponível no cache local.",
              path,
            );
          }
          return record.payload;
        }
        try {
          return await readStudy(reference, manifest.manifest, selection, {
            readJson: (path) => resource(path, "json"),
            async readMarkdown(path) {
              const text = await resource(path, "markdown");
              if (typeof text !== "string")
                throw new ContentError(
                  "RACS-STR-002",
                  "O texto da aula é inválido.",
                  path,
                );
              return text;
            },
          });
        } catch (failure) {
          if (failure instanceof ContentError)
            return { kind: "unavailable", reason: "cache" };
          throw failure;
        }
      },
    ),
  ).subscribe({ next, error });
  return () => subscription.unsubscribe();
}
