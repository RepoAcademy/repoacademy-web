import Dexie from "dexie";
import type { Table } from "dexie";
import type {
  FlashcardState,
  ReviewLog,
  ReviewReward,
  SchedulerConfiguration,
} from "../review/review-contracts";
import type { CatalogCache } from "../catalog/contracts";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import type { LibraryEntry, LibraryReference } from "./contracts";
import type {
  LessonProgress,
  LessonReward,
  StudyPosition,
} from "./learning-contracts";

import type { QuestionAttempt, QuizSession } from "./quiz-contracts";

export const validatorVersion = "racs-0a5d55c-theory-v1";
export const generationKey = "dataGenerationId";
export const dataRevisionKey = "dataRevision";

export interface ManifestCache {
  snapshotKey: string;
  manifest: SnapshotInspection["manifest"];
  schemaVersion: string;
  validatorVersion: string;
  validatedAt: number;
  lastAccessedAt: number;
  byteLength: number;
}

export interface ResourceCache {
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
  declare lessonProgress: Table<LessonProgress, [string, string, string]>;
  declare studyPositions: Table<StudyPosition, [string, string]>;
  declare xpEvents: Table<LessonReward | ReviewReward, string>;
  declare quizSessions: Table<QuizSession, string>;
  declare questionAttempts: Table<QuestionAttempt, string>;
  declare flashcardStates: Table<FlashcardState, [string, string, string]>;
  declare reviewLogs: Table<ReviewLog, string>;
  declare schedulerConfigurations: Table<SchedulerConfiguration, string>;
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
    this.version(3).stores({
      lessonProgress: "[snapshotKey+courseId+lessonId], [snapshotKey+courseId]",
      studyPositions: "[snapshotKey+courseId]",
      xpEvents: "rewardKey",
    });
    this.version(4).stores({
      quizSessions: "sessionId, activityKey, &activeActivityKey",
      questionAttempts: "attemptId, sessionId, &[sessionId+questionId]",
    });
    this.version(5).stores({
      flashcardStates:
        "[snapshotKey+courseId+flashcardId], [snapshotKey+courseId], dueAt, [snapshotKey+dueAt], schedulerConfigId",
      reviewLogs: "reviewId, [flashcardStateKey+reviewedAt], schedulerConfigId",
      schedulerConfigurations: "schedulerConfigId",
    });
    this.version(6).stores({ xpEvents: "rewardKey, flashcardKey" });
  }
}

export const db = new LibraryDatabase();

export async function bumpDataRevision() {
  const key = dataRevisionKey;
  const previous = await db.systemMetadata.get(key);
  await db.systemMetadata.put({
    key,
    value: (typeof previous?.value === "number" ? previous.value : 0) + 1,
  });
}
