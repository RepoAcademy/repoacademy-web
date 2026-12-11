import validateShape from "@repoacademy/spec/dist/flashcards-validator.cjs";
import { ContentError } from "./contracts";
import { validateTheoryMarkdown } from "./theory-markdown";
import type { TheoryMarkdown } from "./theory-markdown";

export interface FlashcardDefinition {
  id: string;
  revision: number;
  front: TheoryMarkdown;
  back: TheoryMarkdown;
}

export function validateFlashcards(data: unknown, path: string) {
  if (!validateShape(data)) {
    throw new ContentError(
      "RACS-STR-002",
      "Estrutura de flashcards inválida.",
      path,
    );
  }
  const { flashcards } = data as { flashcards: FlashcardDefinition[] };
  if (new Set(flashcards.map(({ id }) => id)).size !== flashcards.length) {
    throw new ContentError("RACS-SEM-001", "ID de cartão repetido.", path);
  }
  return {
    flashcards: flashcards.map((card) => ({
      ...card,
      front: validateTheoryMarkdown(card.front, path),
      back: validateTheoryMarkdown(card.back, path),
    })),
  };
}
