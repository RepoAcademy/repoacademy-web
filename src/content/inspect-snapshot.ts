import { ContentError } from "./contracts";
import type { ContentSource, Reference, Snapshot } from "./contracts";
import { validateFlashcards } from "./flashcards";
import { parseContentJson } from "./parse-json";
import { validateLearningDocument } from "./racs-structure";
import type { DocumentKind } from "./racs-structure";
import { validateTheoryMarkdown } from "./theory-markdown";
import { lessonVideos } from "./youtube";

export interface SnapshotInspection {
  snapshot: Snapshot;
  contentId: string;
  schemaVersion: "1.0.0";
  contentVersion: string;
  title: string;
  description: string;
  language: string;
  authors: { name: string; url?: string }[];
  license: string;
  courses: { id: string; title: string; modules: number; lessons: number }[];
  manifest: Record<string, unknown>;
  manifestBytes: number;
  resources: InspectedResource[];
}

export type InspectedResource =
  | {
      path: string;
      byteLength: number;
      type: "json";
      payload: Record<string, unknown>;
    }
  | { path: string; byteLength: number; type: "markdown"; payload: string };

function unique(id: string, visited: Set<string>, file: string) {
  if (visited.has(id)) {
    throw new ContentError(
      "RACS-SEM-001",
      "ID repetido no mesmo escopo.",
      file,
    );
  }
  visited.add(id);
}

export async function inspectSnapshot(
  source: ContentSource,
  address: string,
  signal?: AbortSignal,
): Promise<SnapshotInspection> {
  const snapshot = await source.resolve(address, signal);
  const structuralPaths = new Set(["repoacademy.json"]);
  const markdownPaths = new Set<string>();
  const resources: InspectedResource[] = [];
  const encoder = new TextEncoder();
  let manifestBytes = 0;
  let totalBytes = 0;
  let moduleCount = 0;
  let lessonCount = 0;
  let questionCount = 0;
  let cardCount = 0;

  async function read(path: string, limit: number) {
    const text = await source.read(snapshot, path, limit, signal);
    const byteLength = encoder.encode(text).byteLength;
    totalBytes += byteLength;
    if (totalBytes > 50 * 1024 * 1024) {
      throw new ContentError(
        "RACS-LIM-001",
        "O conteúdo excede o limite total da inspeção.",
        path,
      );
    }
    return { text, byteLength };
  }

  async function structure<T extends Record<string, unknown>>(
    path: string,
    validate: (data: unknown) => T,
    manifest = false,
  ) {
    if (!manifest) {
      if (structuralPaths.has(path) || markdownPaths.has(path)) {
        throw new ContentError(
          "RACS-SEM-001",
          "Arquivo estrutural referenciado mais de uma vez.",
          path,
        );
      }
      structuralPaths.add(path);
    }
    const { text, byteLength } = await read(
      path,
      manifest ? 256 * 1024 : 2 * 1024 * 1024,
    );
    const result = validate(parseContentJson(text, path));
    if (manifest) manifestBytes = byteLength;
    else resources.push({ path, byteLength, type: "json", payload: result });
    return result;
  }

  function document(kind: DocumentKind, path: string, expectedId?: string) {
    return structure(
      path,
      (data) => validateLearningDocument(kind, data, path, expectedId),
      kind === "manifest",
    );
  }

  const manifest = await document("manifest", "repoacademy.json");
  const courses: SnapshotInspection["courses"] = [];
  const courseIds = new Set<string>();

  for (const reference of manifest.courses as Reference[]) {
    unique(reference.id, courseIds, "repoacademy.json");
    const course = await document("course", reference.path, reference.id);
    const moduleIds = new Set<string>();
    const lessonIds = new Set<string>();
    const questionIds = new Set<string>();
    const cardIds = new Set<string>();
    for (const moduleRef of course.modules as Reference[]) {
      unique(moduleRef.id, moduleIds, reference.path);
      if (++moduleCount > 100) {
        throw new ContentError(
          "RACS-LIM-002",
          "O conteúdo excede o limite de módulos.",
          moduleRef.path,
        );
      }
      const module = await document("module", moduleRef.path, moduleRef.id);
      for (const lessonRef of module.lessons as Reference[]) {
        unique(lessonRef.id, lessonIds, moduleRef.path);
        if (++lessonCount > 1000) {
          throw new ContentError(
            "RACS-LIM-002",
            "O conteúdo excede o limite de aulas.",
            lessonRef.path,
          );
        }
        const lesson = await document("lesson", lessonRef.path, lessonRef.id);
        const activityIds = new Set<string>();
        for (const activity of (lesson.activities ?? []) as Reference[]) {
          unique(activity.id, activityIds, lessonRef.path);
          const definition = await document(
            "activity",
            activity.path,
            activity.id,
          );
          for (const question of definition.questions as { id: string }[]) {
            unique(question.id, questionIds, activity.path);
            if (++questionCount > 10000)
              throw new ContentError(
                "RACS-LIM-002",
                "O conteúdo excede o limite de questões.",
                activity.path,
              );
          }
        }
        if (typeof lesson.flashcards === "string") {
          const path = lesson.flashcards;
          const { flashcards } = await structure(path, (data) =>
            validateFlashcards(data, path),
          );
          for (const card of flashcards) {
            unique(card.id, cardIds, path);
            if (++cardCount > 10000)
              throw new ContentError(
                "RACS-LIM-002",
                "O conteúdo excede o limite de cartões.",
                path,
              );
          }
        }
        const videos = lessonVideos(lesson.videos, lessonRef.path);
        const markdownFiles = [
          lesson.content as string | undefined,
          ...videos.map(({ transcript }) => transcript),
        ];
        for (const markdown of markdownFiles) {
          if (!markdown || markdownPaths.has(markdown)) continue;
          if (structuralPaths.has(markdown)) {
            throw new ContentError(
              "RACS-STR-002",
              "O Markdown aponta para um arquivo estrutural.",
              markdown,
            );
          }
          const theory = await read(markdown, 512 * 1024);
          const payload = validateTheoryMarkdown(theory.text, markdown);
          markdownPaths.add(markdown);
          resources.push({
            path: markdown,
            byteLength: theory.byteLength,
            type: "markdown",
            payload,
          });
        }
      }
    }
    courses.push({
      id: course.id,
      title: course.title,
      modules: moduleIds.size,
      lessons: lessonIds.size,
    });
  }

  const trailIds = new Set<string>();
  for (const reference of (manifest.trails ?? []) as Reference[]) {
    unique(reference.id, trailIds, "repoacademy.json");
    const trail = await document("trail", reference.path, reference.id);
    if ((trail.courses as string[]).some((course) => !courseIds.has(course))) {
      throw new ContentError(
        "RACS-SEM-002",
        "A trilha referencia um curso ausente do manifesto.",
        reference.path,
      );
    }
  }

  return {
    snapshot,
    contentId: manifest.id,
    schemaVersion: "1.0.0",
    contentVersion: manifest.contentVersion as string,
    title: manifest.title,
    description: manifest.description as string,
    language: manifest.language as string,
    authors: manifest.authors as SnapshotInspection["authors"],
    license: manifest.license as string,
    courses,
    manifest,
    manifestBytes,
    resources,
  };
}
