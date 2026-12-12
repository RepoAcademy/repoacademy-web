import { answerMatches } from "../content/activity";
import type { QuestionAttempt, QuizSession } from "../library/quiz-contracts";

export function summarizeQuizAttempts(
  sessions: QuizSession[],
  attempts: QuestionAttempt[],
) {
  const questions = new Map(
    sessions.map((session) => [
      session.sessionId,
      new Map(session.questions.map((question) => [question.id, question])),
    ]),
  );
  const confirmedBySession = new Map<string, number>();
  let confirmed = 0;
  let correct = 0;
  for (const attempt of attempts) {
    const question = questions.get(attempt.sessionId)?.get(attempt.questionId);
    if (
      !question ||
      question.revision !== attempt.questionRevision ||
      question.type !== attempt.questionType ||
      attempt.selectedAnswer.type !== question.type ||
      attempt.correctAnswer.type !== question.type ||
      attempt.isCorrect !==
        answerMatches(attempt.selectedAnswer, attempt.correctAnswer)
    ) {
      continue;
    }
    confirmedBySession.set(
      attempt.sessionId,
      (confirmedBySession.get(attempt.sessionId) ?? 0) + 1,
    );
    confirmed++;
    if (attempt.isCorrect) correct++;
  }
  return { confirmed, correct, confirmedBySession };
}

export function summarizeReviewSchedule(
  queue: readonly {
    state: { dueAt: number };
    status: "available" | "suspended" | "unavailable" | "incompatible";
  }[],
  now: number,
) {
  let due = 0;
  let future = 0;
  let unavailableDue = 0;
  let unavailableFuture = 0;
  let nextDueAt: number | undefined;
  for (const { state, status } of queue) {
    if (status === "suspended") continue;
    if (state.dueAt <= now) {
      if (status === "available") due++;
      else unavailableDue++;
    } else {
      if (status === "available") future++;
      else unavailableFuture++;
      nextDueAt = Math.min(nextDueAt ?? state.dueAt, state.dueAt);
    }
  }
  return { due, future, unavailableDue, unavailableFuture, nextDueAt };
}
