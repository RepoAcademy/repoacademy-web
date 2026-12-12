import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import type { LibraryReference } from "../library/contracts";
import type { LessonProgress } from "../library/learning-contracts";
import { db } from "../library/library-database";
import { lessonStatus, requiredProgress } from "../library/progress";
import { localStudy } from "../library/study-cache";
import { lessonPath, snapshotPath } from "../library/study-routes";
import { readReviewQueue, reviewQueueTables } from "../review/review-store";
import { summarizeQuizAttempts } from "./dashboard-metrics";

async function readOutline(reference: LibraryReference) {
  try {
    const result = await localStudy(
      reference,
      { kind: "content", includeOutlines: true },
      { resources: new Map() },
    );
    return result.kind === "content" ? result.outlines : undefined;
  } catch (error) {
    if (!(error instanceof ContentError)) throw error;
  }
}

async function readAvailableLesson(
  reference: LibraryReference,
  courseId: string,
  lessonId: string,
) {
  try {
    const result = await localStudy(
      reference,
      { kind: "lesson", courseId, lessonId },
      { resources: new Map() },
    );
    return result.kind === "lesson" ? result : undefined;
  } catch (error) {
    if (error instanceof ContentError) return undefined;
    throw error;
  }
}

function readDashboard() {
  return db.transaction(
    "r",
    [
      ...reviewQueueTables,
      db.lessonProgress,
      db.studyPositions,
      db.quizSessions,
      db.questionAttempts,
    ],
    async () => {
      const activeKeys = await db.libraryEntries
        .where("status")
        .equals("active")
        .primaryKeys();
      const active = new Set(activeKeys);
      const [references, records, positions, sessions, queue] =
        await Promise.all([
          db.contentReferences.bulkGet(activeKeys),
          db.lessonProgress.where("snapshotKey").anyOf(activeKeys).toArray(),
          db.studyPositions.where("snapshotKey").anyOf(activeKeys).toArray(),
          db.quizSessions
            .filter((session) => active.has(session.snapshotKey))
            .toArray(),
          readReviewQueue(activeKeys),
        ]);
      const referenceByKey = new Map(
        references.flatMap((reference) =>
          reference ? [[reference.snapshotKey, reference] as const] : [],
        ),
      );
      if (referenceByKey.size !== activeKeys.length) {
        throw new Error("Referência ausente na biblioteca ativa.");
      }

      const progressBySnapshot = new Map<
        string,
        Map<string, Map<string, LessonProgress>>
      >();
      for (const record of records) {
        const courses = progressBySnapshot.get(record.snapshotKey) ?? new Map();
        const lessons = courses.get(record.courseId) ?? new Map();
        lessons.set(record.lessonId, record);
        courses.set(record.courseId, lessons);
        progressBySnapshot.set(record.snapshotKey, courses);
      }
      const finishedBySnapshot = new Map<string, number>();
      for (const record of records) {
        if (record.status !== "completed") continue;
        finishedBySnapshot.set(
          record.snapshotKey,
          (finishedBySnapshot.get(record.snapshotKey) ?? 0) + 1,
        );
      }
      const [outlines, attempts] = await Promise.all([
        Promise.all(
          [...referenceByKey.values()].map(async (reference) => ({
            reference,
            courses: await readOutline(reference),
          })),
        ),
        db.questionAttempts
          .where("sessionId")
          .anyOf(sessions.map((session) => session.sessionId))
          .toArray(),
      ]);
      const activity = summarizeQuizAttempts(sessions, attempts);
      const contents = outlines.map(({ reference, courses }) => {
        const saved = progressBySnapshot.get(reference.snapshotKey);
        const courseProgress =
          courses?.flatMap((course) => {
            if (!course) return [];
            const lessons = course.modules.flatMap((module) => module.lessons);
            const progress =
              saved?.get(course.id) ?? new Map<string, LessonProgress>();
            const required = requiredProgress(lessons, progress);
            return [{ id: course.id, title: course.title, lessons, required }];
          }) ?? [];
        const required = courses?.every(Boolean)
          ? courseProgress.reduce(
              (sum, course) => ({
                completed: sum.completed + course.required.completed,
                total: sum.total + course.required.total,
              }),
              { completed: 0, total: 0 },
            )
          : undefined;
        const completedLessons =
          finishedBySnapshot.get(reference.snapshotKey) ?? 0;
        return {
          reference,
          courses: courseProgress,
          required,
          completedLessons,
        };
      });

      positions.sort((a, b) => b.updatedAt - a.updatedAt);
      const positioned = positions[0];
      let continuation;
      let nextLesson;
      for (const position of positions) {
        const reference = referenceByKey.get(position.snapshotKey);
        if (!reference) continue;
        const available = await readAvailableLesson(
          reference,
          position.courseId,
          position.lessonId,
        );
        if (!available) continue;
        const item = available.lesson;
        const saved = progressBySnapshot
          .get(position.snapshotKey)
          ?.get(position.courseId);
        const base = snapshotPath(reference);
        const completed =
          lessonStatus(item, saved?.get(position.lessonId)) === "completed";
        continuation = {
          to: lessonPath(base, position.courseId, position.lessonId),
          title: item.title,
          completed,
          isMostRecent: position === positioned,
          contentTitle: reference.title,
        };
        if (completed && position === positioned) {
          const course = contents
            .find(
              ({ reference }) => reference.snapshotKey === position.snapshotKey,
            )
            ?.courses.find(({ id }) => id === position.courseId);
          const lessons = course?.lessons ?? [];
          const current = lessons.findIndex(({ id }) => id === item.id);
          if (current >= 0) {
            const pending = (lesson: (typeof lessons)[number]) =>
              lesson.required &&
              lessonStatus(lesson, saved?.get(lesson.id)) !== "completed";
            const lesson =
              lessons.slice(current + 1).find(pending) ??
              lessons.slice(0, current).find(pending);
            if (lesson) {
              const available = await readAvailableLesson(
                reference,
                position.courseId,
                lesson.id,
              );
              nextLesson = {
                to: lessonPath(base, position.courseId, lesson.id),
                title: lesson.title,
                available: Boolean(available),
              };
            }
          }
        }
        break;
      }
      const latestUnavailable = Boolean(
        positioned && !continuation?.isMostRecent,
      );

      let recommendation;
      if (!positioned) {
        const first = contents.find(({ courses }) =>
          courses.some(({ lessons }) => lessons.length),
        );
        const course = first?.courses.find(({ lessons }) => lessons.length);
        const lesson = course?.lessons[0];
        if (first && course && lesson) {
          recommendation = {
            to: lessonPath(snapshotPath(first.reference), course.id, lesson.id),
            title: lesson.title,
          };
        }
      }
      const quizzes = await Promise.all(
        sessions
          .filter((session) => session.status === "in-progress")
          .sort((a, b) => b.updatedAt - a.updatedAt)
          .map(async (session) => {
            const reference = referenceByKey.get(session.snapshotKey)!;
            let title = session.activityId;
            try {
              const result = await localStudy(
                reference,
                {
                  kind: "activity",
                  courseId: session.courseId,
                  lessonId: session.lessonId,
                  activityId: session.activityId,
                },
                { resources: new Map() },
              );
              if (result.kind === "activity") title = result.activity.title;
            } catch (error) {
              if (!(error instanceof ContentError)) throw error;
            }
            return {
              id: session.sessionId,
              title,
              contentTitle: reference.title,
              confirmed:
                activity.confirmedBySession.get(session.sessionId) ?? 0,
              total: session.questions.length,
            };
          }),
      );
      const hasHistory =
        activeKeys.length > 0 || (await db.libraryEntries.count()) > 0;
      return {
        contents,
        continuation,
        nextLesson,
        latestUnavailable,
        recommendation,
        quizzes,
        hasHistory,
        performance: {
          confirmed: activity.confirmed,
          correct: activity.correct,
        },
        queue,
      };
    },
  );
}

export function observeDashboard() {
  return liveQuery(readDashboard);
}
