import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import type { LessonAdmission, LessonReward } from "./learning-contracts";
import { bumpDataRevision, db, generationKey } from "./library-database";
import { localStudy } from "./study-cache";

const lessonTables = [
  db.contentReferences,
  db.libraryEntries,
  db.systemMetadata,
  db.manifestCache,
  db.resourceCache,
  db.lessonProgress,
];

async function requireCurrentLesson(admission: LessonAdmission) {
  const {
    snapshotKey,
    generation,
    entryVersion,
    courseId,
    lessonId,
    lessonRevision,
  } = admission;
  const [reference, entry, current] = await Promise.all([
    db.contentReferences.get(snapshotKey),
    db.libraryEntries.get(snapshotKey),
    db.systemMetadata.get(generationKey),
  ]);
  if (
    !reference ||
    entry?.status !== "active" ||
    entry.recordVersion !== entryVersion ||
    current?.value !== generation
  ) {
    throw new ContentError(
      "LIB-CHANGED",
      "A inclusão mudou. Abra a aula novamente pela biblioteca.",
    );
  }
  const lesson = await localStudy(
    reference,
    { kind: "lesson", courseId, lessonId },
    { resources: new Map() },
  );
  if (lesson.kind !== "lesson" || lesson.lesson.revision !== lessonRevision) {
    throw new ContentError(
      "STUDY-CHANGED",
      "A revisão da aula não está disponível. Abra a aula novamente.",
    );
  }
  return reference;
}

export function recordLessonAccess(
  admission: LessonAdmission,
  accessedAt: number,
) {
  const { snapshotKey, courseId, lessonId, lessonRevision } = admission;
  return db.transaction(
    "rw",
    [...lessonTables, db.studyPositions],
    async () => {
      await requireCurrentLesson(admission);
      const [previous, position] = await Promise.all([
        db.lessonProgress.get([snapshotKey, courseId, lessonId]),
        db.studyPositions.get([snapshotKey, courseId]),
      ]);
      if (previous && previous.lessonRevision !== lessonRevision)
        throw new ContentError(
          "STUDY-CHANGED",
          "A revisão não corresponde ao progresso salvo.",
        );
      const updateProgress = !previous || accessedAt > previous.lastAccessedAt;
      const updatePosition =
        !position ||
        accessedAt > position.updatedAt ||
        (accessedAt === position.updatedAt && lessonId !== position.lessonId);
      if (!updateProgress && !updatePosition) return;
      if (updateProgress) {
        await db.lessonProgress.put({
          ...(previous ?? {
            snapshotKey,
            courseId,
            lessonId,
            lessonRevision,
            status: "in-progress",
            startedAt: accessedAt,
          }),
          lastAccessedAt: accessedAt,
          recordVersion: (previous?.recordVersion ?? 0) + 1,
        });
      }
      if (updatePosition) {
        await db.studyPositions.put({
          snapshotKey,
          courseId,
          lessonId,
          updatedAt: accessedAt,
          recordVersion: (position?.recordVersion ?? 0) + 1,
        });
      }
      await bumpDataRevision();
    },
  );
}

export function completeLesson(admission: LessonAdmission) {
  const { snapshotKey, courseId, lessonId, lessonRevision } = admission;
  return db.transaction("rw", [...lessonTables, db.xpEvents], async () => {
    const reference = await requireCurrentLesson(admission);
    const previous = await db.lessonProgress.get([
      snapshotKey,
      courseId,
      lessonId,
    ]);
    if (previous && previous.lessonRevision !== lessonRevision)
      throw new ContentError(
        "STUDY-CHANGED",
        "A revisão não corresponde ao progresso salvo.",
      );
    if (previous?.status === "completed") return 0;
    const occurredAt = Math.max(Date.now(), previous?.lastAccessedAt ?? 0);
    await db.lessonProgress.put({
      snapshotKey,
      courseId,
      lessonId,
      lessonRevision,
      status: "completed",
      startedAt: previous?.startedAt ?? occurredAt,
      lastAccessedAt: previous?.lastAccessedAt ?? occurredAt,
      completedAt: occurredAt,
      recordVersion: (previous?.recordVersion ?? 0) + 1,
    });
    const eventType = "lesson-first-completed";
    const rewardKey = JSON.stringify([
      eventType,
      reference.provider,
      reference.repositoryId,
      reference.contentId,
      courseId,
      lessonId,
    ]);
    const award = (await db.xpEvents.get(rewardKey)) ? 0 : 10;
    if (award) {
      const event: LessonReward = {
        rewardKey,
        eventType,
        amount: award,
        occurredAt,
        policyVersion: "1.0.0",
        source: {
          type: "lesson-completion",
          snapshotKey,
          courseId,
          lessonId,
          lessonRevision,
        },
      };
      await db.xpEvents.add(event);
    }
    await bumpDataRevision();
    return award;
  });
}

export function observeCourseLearning(snapshotKey: string, courseId: string) {
  return liveQuery(() =>
    db.transaction("r", db.studyPositions, db.lessonProgress, async () => {
      const key: [string, string] = [snapshotKey, courseId];
      const [position, progress] = await Promise.all([
        db.studyPositions.get(key),
        db.lessonProgress.where("[snapshotKey+courseId]").equals(key).toArray(),
      ]);
      return {
        position,
        progress: new Map(progress.map((record) => [record.lessonId, record])),
      };
    }),
  );
}

export function observeLessonLearning({
  snapshotKey,
  courseId,
  lessonId,
}: LessonAdmission) {
  return liveQuery(() =>
    db.lessonProgress.get([snapshotKey, courseId, lessonId]),
  );
}

export function observeTrailLearning(snapshotKey: string, courseIds: string[]) {
  return liveQuery(() =>
    db.transaction("r", db.studyPositions, db.lessonProgress, async () => {
      const keys = courseIds.map((id): [string, string] => [snapshotKey, id]);
      const [positions, progress] = await Promise.all([
        db.studyPositions.bulkGet(keys),
        db.lessonProgress.where("[snapshotKey+courseId]").anyOf(keys).toArray(),
      ]);
      return { positions, progress };
    }),
  );
}
