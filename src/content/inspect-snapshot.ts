import * as validators from "@repoacademy/spec/dist/validators.cjs";
import { ContentError } from "./contracts";
import type { ContentSource, Reference, Snapshot } from "./contracts";
import { parseContentJson } from "./parse-json";

type DocumentKind = "manifest" | "course" | "module" | "lesson" | "trail";
type Document = Record<string, unknown> & { id: string; title: string };

export interface SnapshotInspection {
  snapshot: Snapshot;
  contentId: string;
  contentVersion: string;
  title: string;
  courses: { id: string; title: string; modules: number; lessons: number }[];
}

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
  let totalBytes = 0;
  let moduleCount = 0;
  let lessonCount = 0;

  async function read(path: string, limit: number) {
    const text = await source.read(snapshot, path, limit, signal);
    totalBytes += new TextEncoder().encode(text).byteLength;
    if (totalBytes > 50 * 1024 * 1024) {
      throw new ContentError(
        "RACS-LIM-001",
        "O conteúdo excede o limite total da inspeção.",
        path,
      );
    }
    return text;
  }

  async function document(
    kind: DocumentKind,
    path: string,
    expectedId?: string,
  ) {
    if (expectedId !== undefined) {
      if (structuralPaths.has(path)) {
        throw new ContentError(
          "RACS-SEM-001",
          "Arquivo estrutural referenciado mais de uma vez.",
          path,
        );
      }
      structuralPaths.add(path);
    }
    const data = parseContentJson(
      await read(path, kind === "manifest" ? 256 * 1024 : 2 * 1024 * 1024),
      path,
    );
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
    const result = data as Document;
    if (expectedId !== undefined && result.id !== expectedId) {
      throw new ContentError(
        "RACS-SEM-002",
        "O ID do documento diverge da referência.",
        path,
      );
    }
    if (
      result.cover !== undefined ||
      result.assets !== undefined ||
      result.activities !== undefined ||
      result.flashcards !== undefined ||
      result.videos !== undefined
    ) {
      throw new ContentError(
        "RACS-VER-002",
        "Esta inspeção cobre o recorte de aulas teóricas sem inventário de mídias.",
        path,
      );
    }
    return result;
  }

  const manifest = await document("manifest", "repoacademy.json");
  const courses: SnapshotInspection["courses"] = [];
  const courseIds = new Set<string>();

  for (const reference of manifest.courses as Reference[]) {
    unique(reference.id, courseIds, "repoacademy.json");
    const course = await document("course", reference.path, reference.id);
    const moduleIds = new Set<string>();
    const lessonIds = new Set<string>();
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
        const markdown = lesson.content as string;
        if (!markdownPaths.has(markdown)) {
          const theory = await read(markdown, 512 * 1024);
          if (!theory.trim()) {
            throw new ContentError(
              "RACS-STR-002",
              "O arquivo de teoria está vazio.",
              markdown,
            );
          }
          markdownPaths.add(markdown);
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
    contentVersion: manifest.contentVersion as string,
    title: manifest.title,
    courses,
  };
}
