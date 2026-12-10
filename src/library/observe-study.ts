import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import type { LessonAdmission } from "./learning-contracts";
import { db, generationKey } from "./library-database";
import type { StudyResult } from "./read-study";
import { localStudy, touchStudyCache } from "./study-cache";
import type { CacheAccess } from "./study-cache";
import type { StudySelection } from "./study-routes";

export function observeStudy(
  snapshotKey: string,
  selection: StudySelection,
  next: (result: StudyResult, admission?: LessonAdmission) => void,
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
        db.systemMetadata,
      ],
      async (): Promise<{
        result: StudyResult;
        access?: CacheAccess;
        admission?: LessonAdmission;
      }> => {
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
          const result = await localStudy(reference, selection, access);
          const generation =
            result.kind === "lesson" &&
            (await db.systemMetadata.get(generationKey))?.value;
          const admission =
            result.kind === "lesson" && typeof generation === "string"
              ? {
                  snapshotKey,
                  courseId: result.course.id,
                  lessonId: result.lesson.id,
                  lessonRevision: result.lesson.revision,
                  entryVersion: entry.recordVersion,
                  generation,
                }
              : undefined;
          return { result, access, admission };
        } catch (failure) {
          if (failure instanceof ContentError)
            return { result: { kind: "unavailable", reason: "cache" } };
          throw failure;
        }
      },
    ),
  ).subscribe({
    next({ result, access, admission }) {
      next(result, admission);
      if (access) void touchStudyCache(access).catch(() => undefined);
    },
    error,
  });
  return () => subscription.unsubscribe();
}
