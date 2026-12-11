import { DefaultScheduler, Rating, State } from "ts-fsrs";
import type { DefaultSchedulerCard } from "ts-fsrs";

export type ReviewRating = "again" | "hard" | "good" | "easy";
export type ScheduleKind = "learning-step" | "relearning-step" | "regular";

const ratings = {
  again: Rating.Again,
  hard: Rating.Hard,
  good: Rating.Good,
  easy: Rating.Easy,
} as const;

export const schedulerConfiguration = {
  schedulerConfigId: "fsrs-6-ts-fsrs-6.0.1-v1",
  algorithm: "FSRS",
  modelVersion: "FSRS-6",
  libraryVersion: "6.0.1",
  stateFormatVersion: 1,
  desiredRetention: 0.9,
  weights: [
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722,
    0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425,
    0.0912, 0.0658, 0.1542,
  ],
  learningSteps: ["1m", "10m"],
  relearningSteps: ["10m"],
  maximumIntervalDays: 36500,
  enableFuzz: false,
  enableShortTerm: true,
  allowModelOverride: false,
  graduatingInterval: 1,
  clearStatsOnForget: true,
} as const;

type SchedulerCard = DefaultSchedulerCard<"FSRS-6">;
export type SchedulerState = Omit<SchedulerCard, "dueAt" | "lastReviewAt"> & {
  formatVersion: 1;
  dueAt: number;
  lastReviewAt: number;
};

let loadingScheduler: ReturnType<typeof DefaultScheduler<"FSRS-6">> | undefined;

export async function loadScheduler() {
  const config = schedulerConfiguration;
  const scheduler = await (loadingScheduler ??= DefaultScheduler({
    version: config.modelVersion,
    weights: config.weights,
    desiredRetention: config.desiredRetention,
    learningSteps: config.learningSteps,
    relearningSteps: config.relearningSteps,
    maximumInterval: config.maximumIntervalDays,
    enableFuzz: config.enableFuzz,
    enableShortTerm: config.enableShortTerm,
    allowModelOverride: config.allowModelOverride,
    graduatingInterval: config.graduatingInterval,
    clearStatsOnForget: config.clearStatsOnForget,
  }));
  return function schedule(
    cardId: string,
    previous: SchedulerState | undefined,
    rating: ReviewRating,
    timestamp: number,
  ) {
    if (
      !Number.isSafeInteger(timestamp) ||
      timestamp < 0 ||
      !Number.isFinite(new Date(timestamp).getTime()) ||
      (previous &&
        (previous.formatVersion !== config.stateFormatVersion ||
          previous.cardId !== cardId ||
          timestamp < previous.lastReviewAt))
    ) {
      throw new RangeError(
        "O relógio ou o estado do agendador é incompatível.",
      );
    }
    const now = new Date(timestamp);
    const card = previous
      ? {
          ...previous,
          dueAt: new Date(previous.dueAt),
          lastReviewAt: new Date(previous.lastReviewAt),
        }
      : scheduler.newCard({ cardId, now });
    const { card: next } = scheduler.review({
      card,
      now,
      grade: ratings[rating],
    });
    const kind: ScheduleKind =
      next.state === State.Review
        ? "regular"
        : next.state === State.Relearning
          ? "relearning-step"
          : "learning-step";
    const state: SchedulerState = {
      ...next,
      formatVersion: config.stateFormatVersion,
      dueAt: next.dueAt.getTime(),
      lastReviewAt: timestamp,
    };
    return { state, kind };
  };
}
