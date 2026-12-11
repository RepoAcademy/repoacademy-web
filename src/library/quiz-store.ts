import { liveQuery } from "dexie";
import { answerMatches } from "../content/activity";
import type { Activity, Answer } from "../content/activity";
import { ContentError } from "../content/contracts";
import { bumpDataRevision, db, generationKey } from "./library-database";
import { activityKey } from "./quiz-contracts";
import type { QuestionAttempt, QuizKey } from "./quiz-contracts";
import { localStudy } from "./study-cache";

type PreparedQuiz = {
  context: QuizKey;
  generation: string;
  entryVersion: number;
  activity: Activity;
};

function changed(
  message = "O questionário mudou. Confira os dados atualizados e tente novamente.",
) {
  return new ContentError("QUIZ-STATE", message);
}

export function prepareQuiz(context: QuizKey): Promise<PreparedQuiz> {
  return db.transaction(
    "r",
    [
      db.contentReferences,
      db.libraryEntries,
      db.systemMetadata,
      db.manifestCache,
      db.resourceCache,
    ],
    async () => {
      const [reference, entry, generation] = await Promise.all([
        db.contentReferences.get(context.snapshotKey),
        db.libraryEntries.get(context.snapshotKey),
        db.systemMetadata.get(generationKey),
      ]);
      if (
        !reference ||
        entry?.status !== "active" ||
        typeof generation?.value !== "string"
      ) {
        throw changed("A atividade precisa estar em uma inclusão ativa.");
      }
      const { courseId, lessonId, activityId } = context;
      const view = await localStudy(
        reference,
        { kind: "activity", courseId, lessonId, activityId },
        { resources: new Map() },
      );
      if (view.kind !== "activity")
        throw changed("A atividade não está disponível nesta revisão.");
      return {
        context,
        entryVersion: entry.recordVersion,
        generation: generation.value,
        activity: view.activity,
      };
    },
  );
}

async function requireActive(prepared: PreparedQuiz) {
  const [entry, generation] = await Promise.all([
    db.libraryEntries.get(prepared.context.snapshotKey),
    db.systemMetadata.get(generationKey),
  ]);
  if (
    entry?.status !== "active" ||
    entry.recordVersion !== prepared.entryVersion ||
    generation?.value !== prepared.generation
  ) {
    throw changed(
      "A inclusão não está mais ativa ou foi alterada. Abra a atividade novamente.",
    );
  }
}

export async function startQuiz(context: QuizKey) {
  const prepared = await prepareQuiz(context);
  return db.transaction(
    "rw",
    db.libraryEntries,
    db.systemMetadata,
    db.quizSessions,
    async () => {
      await requireActive(prepared);
      const key = activityKey(context);
      const active = await db.quizSessions
        .where("activeActivityKey")
        .equals(key)
        .first();
      if (active) return active.sessionId;
      const questions = prepared.activity.questions.map(
        ({ id, revision, type }) => ({ id, revision, type }),
      );
      const now = Date.now();
      const sessionId = crypto.randomUUID();
      await db.quizSessions.add({
        ...context,
        sessionId,
        activityKey: key,
        activeActivityKey: key,
        questions,
        status: "in-progress",
        currentQuestionId: questions[0]!.id,
        draftAnswers: [],
        revealedHintQuestionIds: [],
        startedAt: now,
        updatedAt: now,
        recordVersion: 1,
      });
      await bumpDataRevision();
      return sessionId;
    },
  );
}

type QuizAction =
  | { kind: "move" | "hint"; questionId: string }
  | { kind: "draft" | "confirm"; questionId: string; answer: Answer }
  | { kind: "finish" | "abandon" };

export function applyQuizAction(
  prepared: PreparedQuiz,
  version: number,
  sessionId: string,
  action: QuizAction,
) {
  return db.transaction(
    "rw",
    db.libraryEntries,
    db.systemMetadata,
    db.quizSessions,
    db.questionAttempts,
    async () => {
      await requireActive(prepared);
      const session = await db.quizSessions.get(sessionId);
      if (!session || session.activityKey !== activityKey(prepared.context))
        throw changed();
      const question =
        "questionId" in action
          ? prepared.activity.questions.find((q) => q.id === action.questionId)
          : undefined;
      if (
        "questionId" in action &&
        (!question ||
          !session.questions.some(
            (q) =>
              q.id === question.id &&
              q.revision === question.revision &&
              q.type === question.type,
          ))
      )
        throw changed();
      const previous =
        question &&
        (await db.questionAttempts
          .where("[sessionId+questionId]")
          .equals([sessionId, question.id])
          .first());
      if (
        action.kind === "confirm" &&
        previous &&
        answerMatches(previous.selectedAnswer, action.answer)
      )
        return;
      if (session.status !== "in-progress" || session.recordVersion !== version)
        throw changed();

      const next = {
        ...session,
        updatedAt: Math.max(Date.now(), session.updatedAt),
        recordVersion: version + 1,
      };
      switch (action.kind) {
        case "move":
          if (session.currentQuestionId === action.questionId) return;
          next.currentQuestionId = action.questionId;
          break;
        case "hint":
          if (previous || !question?.hint) throw changed();
          if (session.revealedHintQuestionIds.includes(action.questionId))
            return;
          next.revealedHintQuestionIds = [
            ...session.revealedHintQuestionIds,
            action.questionId,
          ];
          break;
        case "draft":
        case "confirm": {
          if (previous || !question || question.type !== action.answer.type)
            throw changed();
          const selected = action.answer;
          if (
            selected.type === "multiple-choice" &&
            (question.type !== "multiple-choice" ||
              !question.options.some(
                (option) => option.id === selected.optionId,
              ))
          )
            throw changed();
          const saved = session.draftAnswers.find(
            (draft) => draft.questionId === question.id,
          )?.answer;
          const drafts = session.draftAnswers.filter(
            (draft) => draft.questionId !== question.id,
          );
          if (action.kind === "draft") {
            if (saved && answerMatches(saved, selected)) return;
            next.draftAnswers = [
              ...drafts,
              { questionId: question.id, answer: selected },
            ];
            break;
          }
          const correctAnswer: Answer =
            question.type === "multiple-choice"
              ? { type: question.type, optionId: question.correctOptionId }
              : { type: question.type, value: question.correctAnswer };
          await db.questionAttempts.add({
            attemptId: crypto.randomUUID(),
            sessionId,
            questionId: question.id,
            questionRevision: question.revision,
            questionType: question.type,
            selectedAnswer: selected,
            correctAnswer,
            isCorrect: answerMatches(selected, correctAnswer),
            confirmedAt: next.updatedAt,
            hintUsed: session.revealedHintQuestionIds.includes(question.id),
          });
          next.draftAnswers = drafts;
          break;
        }
        case "finish":
          if (
            (await db.questionAttempts
              .where("sessionId")
              .equals(sessionId)
              .count()) !== session.questions.length
          ) {
            throw changed("Confirme todas as questões antes de finalizar.");
          }
          next.status = "completed";
          next.completedAt = next.updatedAt;
          delete next.activeActivityKey;
          break;
        case "abandon":
          next.status = "abandoned";
          next.abandonedAt = next.updatedAt;
          next.draftAnswers = [];
          delete next.activeActivityKey;
          break;
      }
      await db.quizSessions.put(next);
      await bumpDataRevision();
    },
  );
}

export function observeActivityHistory(context: QuizKey) {
  return liveQuery(() =>
    db.transaction("r", db.quizSessions, db.questionAttempts, async () => {
      const sessions = await db.quizSessions
        .where("activityKey")
        .equals(activityKey(context))
        .sortBy("startedAt");
      const attempts = sessions.length
        ? await db.questionAttempts
            .where("sessionId")
            .anyOf(sessions.map((item) => item.sessionId))
            .toArray()
        : [];
      const groups = new Map<string, QuestionAttempt[]>();
      for (const attempt of attempts) {
        const group = groups.get(attempt.sessionId) ?? [];
        group.push(attempt);
        groups.set(attempt.sessionId, group);
      }
      return sessions.reverse().map((session) => ({
        session,
        attempts: groups.get(session.sessionId) ?? [],
      }));
    }),
  );
}

export function observeQuiz(sessionId: string) {
  return liveQuery(() =>
    db.transaction(
      "r",
      db.quizSessions,
      db.questionAttempts,
      db.contentReferences,
      async () => {
        const session = await db.quizSessions.get(sessionId);
        if (!session) return undefined;
        const [attempts, reference] = await Promise.all([
          db.questionAttempts.where("sessionId").equals(sessionId).toArray(),
          db.contentReferences.get(session.snapshotKey),
        ]);
        return { session, attempts, reference };
      },
    ),
  );
}
