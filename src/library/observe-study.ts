import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import { db } from "./library-database";
import type { StudyResult } from "./read-study";
import { localStudy, touchStudyCache } from "./study-cache";
import type { CacheAccess } from "./study-cache";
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
      async (): Promise<{ result: StudyResult; access?: CacheAccess }> => {
        const [reference, entry] = await Promise.all([
          db.contentReferences.get(snapshotKey),
          db.libraryEntries.get(snapshotKey),
        ]);
        if (!reference || !entry)
          return { result: { kind: "unavailable", reason: "absent" } };
        if (entry.status !== "active")
          return { result: { kind: "unavailable", reason: "removed" } };
        const access: CacheAccess = { resources: new Map() };
        try {
          return {
            result: await localStudy(reference, selection, access),
            access,
          };
        } catch (failure) {
          if (failure instanceof ContentError)
            return { result: { kind: "unavailable", reason: "cache" } };
          throw failure;
        }
      },
    ),
  ).subscribe({
    next({ result, access }) {
      next(result);
      if (access) void touchStudyCache(access).catch(() => undefined);
    },
    error,
  });
  return () => subscription.unsubscribe();
}
