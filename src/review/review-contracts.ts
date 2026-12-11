import type {
  ReviewRating,
  ScheduleKind,
  SchedulerState,
  schedulerConfiguration,
} from "./scheduler";

export interface FlashcardKey {
  snapshotKey: string;
  courseId: string;
  lessonId: string;
  flashcardId: string;
}

export interface FlashcardState extends FlashcardKey {
  collectionPath: string;
  flashcardRevision: number;
  schedulerConfigId: string;
  scheduleKind: ScheduleKind;
  dueAt: number;
  lastReviewedAt: number;
  firstReviewedAt: number;
  reviewCount: number;
  reviewCycleId?: string;
  schedulerState: SchedulerState;
  recordVersion: number;
}

export interface ReviewLog {
  reviewId: string;
  flashcardStateKey: string;
  flashcardRevision: number;
  schedulerConfigId: string;
  rating: ReviewRating;
  reviewedAt: number;
  previousState: FlashcardState | null;
  resultingState: FlashcardState;
  previousRecordVersion: number | null;
  resultingRecordVersion: number;
  reviewCycleId?: string;
}

export type SchedulerConfiguration = typeof schedulerConfiguration & {
  createdAt: number;
};

export function cardKey({
  snapshotKey,
  courseId,
  flashcardId,
}: FlashcardKey): [string, string, string] {
  return [snapshotKey, courseId, flashcardId];
}
