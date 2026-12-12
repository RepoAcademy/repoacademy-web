import type { LibraryReference } from "../library/contracts";
import type { LessonKey, LessonReward } from "../library/learning-contracts";
import type { FlashcardState, ReviewReward } from "../review/review-contracts";

const policyVersion = "1.0.0";
type ContentIdentity = Pick<
  LibraryReference,
  "provider" | "repositoryId" | "contentId"
>;

function contentIdentity(reference: ContentIdentity) {
  return [reference.provider, reference.repositoryId, reference.contentId];
}

export function lessonReward(
  reference: ContentIdentity,
  lesson: LessonKey & { lessonRevision: number },
  occurredAt: number,
): LessonReward {
  const eventType = "lesson-first-completed";
  const { snapshotKey, courseId, lessonId, lessonRevision } = lesson;
  return {
    rewardKey: JSON.stringify([
      eventType,
      ...contentIdentity(reference),
      courseId,
      lessonId,
    ]),
    eventType,
    amount: 10,
    occurredAt,
    policyVersion,
    source: {
      type: "lesson-completion",
      snapshotKey,
      courseId,
      lessonId,
      lessonRevision,
    },
  };
}

export function reviewRewardKey(stateKey: string, cycleId: string) {
  return JSON.stringify(["scheduled-review-completed", stateKey, cycleId]);
}

export function reviewReward(
  reference: ContentIdentity,
  previous: FlashcardState | undefined,
  stateKey: string,
  reviewId: string,
  occurredAt: number,
): ReviewReward | undefined {
  if (
    !previous ||
    previous.scheduleKind !== "regular" ||
    previous.dueAt > occurredAt ||
    !previous.reviewCycleId
  )
    return;
  const { courseId, flashcardId, reviewCycleId } = previous;
  const flashcardKey = JSON.stringify([
    ...contentIdentity(reference),
    courseId,
    flashcardId,
  ]);
  return {
    rewardKey: reviewRewardKey(stateKey, reviewCycleId),
    eventType: "scheduled-review-completed",
    amount: 5,
    occurredAt,
    policyVersion,
    flashcardKey,
    source: {
      type: "flashcard-review",
      flashcardKey,
      flashcardStateKey: stateKey,
      reviewId,
      reviewCycleId,
    },
  };
}

export function belongsToRewardedFlow(
  reward: ReviewReward,
  assigned: LessonReward | ReviewReward | undefined,
) {
  return (
    !assigned ||
    (assigned.source.type === "flashcard-review" &&
      assigned.source.flashcardStateKey === reward.source.flashcardStateKey)
  );
}
