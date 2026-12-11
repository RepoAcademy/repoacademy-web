import validateShape from "@repoacademy/spec/dist/activity-validator.cjs";
import { ContentError } from "./contracts";
import { validateTheoryMarkdown } from "./theory-markdown";
import type { TheoryMarkdown } from "./theory-markdown";

export type Answer =
  | { type: "multiple-choice"; optionId: string }
  | { type: "true-false"; value: boolean };
interface QuestionText<T> {
  id: string;
  revision: number;
  statement: T;
  hint?: T;
  explanation?: T;
}
export type Question<T = TheoryMarkdown> = QuestionText<T> &
  (
    | {
        type: "multiple-choice";
        options: { id: string; text: T }[];
        correctOptionId: string;
      }
    | { type: "true-false"; correctAnswer: boolean }
  );
export type Activity<T = TheoryMarkdown> = {
  id: string;
  title: string;
  description?: string;
  questions: Question<T>[];
};

export function validateActivity(
  data: unknown,
  path: string,
  expectedId: string,
): Activity {
  if (!validateShape(data)) {
    throw new ContentError(
      "RACS-STR-002",
      "Estrutura de atividade inválida.",
      path,
    );
  }
  const input = data as Activity<string>;
  if (
    input.id !== expectedId ||
    new Set(input.questions.map((q) => q.id)).size !== input.questions.length
  ) {
    throw new ContentError(
      "RACS-SEM-002",
      "ID de atividade divergente ou questão duplicada.",
      path,
    );
  }
  return {
    ...input,
    questions: input.questions.map((question): Question => {
      const markdown = {
        statement: validateTheoryMarkdown(question.statement, path),
        hint:
          question.hint === undefined
            ? undefined
            : validateTheoryMarkdown(question.hint, path),
        explanation:
          question.explanation === undefined
            ? undefined
            : validateTheoryMarkdown(question.explanation, path),
      };
      if (question.type === "true-false") return { ...question, ...markdown };
      const ids = new Set(question.options.map((option) => option.id));
      if (
        ids.size !== question.options.length ||
        !ids.has(question.correctOptionId)
      ) {
        throw new ContentError(
          "RACS-SEM-002",
          "IDs das opções ou gabarito inválidos.",
          path,
        );
      }
      return {
        ...question,
        ...markdown,
        options: question.options.map((option) => ({
          id: option.id,
          text: validateTheoryMarkdown(option.text, path),
        })),
      };
    }),
  };
}

export function answerMatches(a: Answer, b: Answer) {
  return a.type === "true-false"
    ? b.type === a.type && b.value === a.value
    : b.type === a.type && b.optionId === a.optionId;
}
