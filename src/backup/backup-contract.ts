import type { LibraryEntry, LibraryReference } from "../library/contracts";
import type {
  LessonProgress,
  LessonReward,
  StudyPosition,
} from "../library/learning-contracts";
import type { QuestionAttempt, QuizSession } from "../library/quiz-contracts";
import type {
  FlashcardState,
  ReviewLog,
  ReviewReward,
  SchedulerConfiguration,
} from "../review/review-contracts";

export const backupFormat = "repoacademy-backup";
export const formatVersion = "1.0.0";
export const maximumBackupBytes = 50 * 1024 * 1024;

export type BackupReward =
  | Omit<LessonReward, "rewardKey">
  | Omit<ReviewReward, "rewardKey" | "flashcardKey">;

type Logical<T> = T extends object ? Omit<T, "recordVersion"> : never;

export interface BackupData {
  contentReferences: Omit<LibraryReference, "snapshotKey" | "contentKey">[];
  libraryEntries: Omit<LibraryEntry, "recordVersion">[];
  lessonProgress: Logical<LessonProgress>[];
  studyPositions: Omit<StudyPosition, "recordVersion">[];
  quizSessions: Omit<
    QuizSession,
    "activityKey" | "activeActivityKey" | "recordVersion"
  >[];
  questionAttempts: QuestionAttempt[];
  flashcardStates: FlashcardState[];
  reviewLogs: ReviewLog[];
  schedulerConfigurations: SchedulerConfiguration[];
  xpEvents: BackupReward[];
  portablePreferences: Record<string, never>;
}

export interface Backup {
  format: typeof backupFormat;
  formatVersion: typeof formatVersion;
  applicationVersion: string;
  exportedAt: number;
  data: BackupData;
}

export class BackupError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export function backupSummary(data: BackupData) {
  return {
    active: data.libraryEntries.filter(({ status }) => status === "active")
      .length,
    completed: data.lessonProgress.filter(
      ({ status }) => status === "completed",
    ).length,
    attempts: data.questionAttempts.length,
    cards: data.flashcardStates.length,
    reviews: data.reviewLogs.length,
    xp: data.xpEvents.reduce((total, event) => total + event.amount, 0),
  };
}
