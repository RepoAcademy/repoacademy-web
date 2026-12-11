import * as validators from "@repoacademy/spec/dist/validators.cjs";
import { validateActivity } from "./activity";
import { ContentError } from "./contracts";
import { lessonVideos } from "./youtube";

export type DocumentKind =
  "manifest" | "course" | "module" | "lesson" | "trail" | "activity";
export type RacsDocument = Record<string, unknown> & {
  id: string;
  title: string;
};

export function validateRacsDocument(
  kind: DocumentKind,
  data: unknown,
  path: string,
  expectedId?: string,
): RacsDocument {
  if (kind === "activity")
    return validateActivity(data, path, expectedId ?? "");
  if (
    kind === "manifest" &&
    data &&
    typeof data === "object" &&
    "schemaVersion" in data &&
    typeof data.schemaVersion === "string" &&
    data.schemaVersion !== "1.0.0"
  ) {
    throw new ContentError(
      "RACS-VER-001",
      "Versão da RACS não suportada.",
      path,
    );
  }
  if (!validators[kind](data)) {
    const pointer = validators[kind].errors?.[0]?.instancePath;
    throw new ContentError(
      "RACS-STR-002",
      pointer
        ? `Estrutura RACS inválida em ${pointer}.`
        : "Estrutura RACS inválida.",
      path,
    );
  }
  const result = data as RacsDocument;
  if (expectedId !== undefined && result.id !== expectedId) {
    throw new ContentError(
      "RACS-SEM-002",
      "O ID do documento diverge da referência.",
      path,
    );
  }
  return result;
}

export function validateLearningDocument(
  kind: DocumentKind,
  data: unknown,
  path: string,
  expectedId?: string,
) {
  const result = validateRacsDocument(kind, data, path, expectedId);
  if (
    result.cover !== undefined ||
    result.assets !== undefined ||
    result.flashcards !== undefined
  ) {
    throw new ContentError(
      "RACS-VER-002",
      "Este recorte cobre teoria, YouTube e atividades sem inventário de mídias.",
      path,
    );
  }
  if (kind === "lesson") lessonVideos(result.videos, path);
  return result;
}
