import type { Answer } from "../content/activity";
import type { LessonKey } from "./learning-contracts";

export interface QuizKey extends LessonKey {
  activityId: string;
}

export interface QuizSession extends QuizKey {
  sessionId: string;
  activityKey: string;
  activeActivityKey?: string;
  status: "in-progress" | "completed" | "abandoned";
  questions: { id: string; revision: number; type: Answer["type"] }[];
  currentQuestionId: string;
  draftAnswers: { questionId: string; answer: Answer }[];
  revealedHintQuestionIds: string[];
  startedAt: number;
  updatedAt: number;
  completedAt?: number;
  abandonedAt?: number;
  recordVersion: number;
}

export interface QuestionAttempt {
  attemptId: string;
  sessionId: string;
  questionId: string;
  questionRevision: number;
  questionType: Answer["type"];
  selectedAnswer: Answer;
  correctAnswer: Answer;
  isCorrect: boolean;
  confirmedAt: number;
  hintUsed: boolean;
}

export function activityKey(context: QuizKey) {
  return JSON.stringify([
    context.snapshotKey,
    context.courseId,
    context.lessonId,
    context.activityId,
  ]);
}
