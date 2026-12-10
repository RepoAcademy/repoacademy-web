import { ContentError } from "../content/contracts";
import type { Reference } from "../content/contracts";
import { validateRacsDocument } from "../content/racs-structure";
import type { DocumentKind } from "../content/racs-structure";
import { validateTheoryMarkdown } from "../content/theory-markdown";
import type { TheoryMarkdown } from "../content/theory-markdown";
import type { LibraryReference } from "./contracts";
import type { StudySelection } from "./study-routes";

type CourseItem = { id: string; title: string; description: string };
type LessonItem = { id: string; title: string; required: boolean };
type ModuleItem = { id: string; title: string; lessons: LessonItem[] };

export type StudyResult =
  | {
      kind: "unavailable";
      reason: "absent" | "removed" | "cache" | "selection";
    }
  | { kind: "content"; reference: LibraryReference; courses: CourseItem[] }
  | {
      kind: "course";
      reference: LibraryReference;
      course: CourseItem;
      modules: ModuleItem[];
    }
  | {
      kind: "lesson";
      reference: LibraryReference;
      course: CourseItem;
      lesson: LessonItem;
      markdown: TheoryMarkdown;
      previous?: LessonItem;
      next?: LessonItem;
    };

interface StudyCache {
  readJson(path: string): Promise<unknown>;
  readMarkdown(path: string): Promise<string>;
}

function ensureUnique(references: Reference[], path: string) {
  if (new Set(references.map(({ id }) => id)).size !== references.length) {
    throw new ContentError(
      "RACS-SEM-001",
      "IDs repetidos no material local.",
      path,
    );
  }
}

export async function readStudy(
  reference: LibraryReference,
  manifestData: unknown,
  selection: StudySelection,
  cache: StudyCache,
): Promise<StudyResult> {
  const manifest = validateRacsDocument(
    "manifest",
    manifestData,
    "repoacademy.json",
    reference.contentId,
  );
  if (
    manifest.schemaVersion !== reference.schemaVersion ||
    manifest.contentVersion !== reference.contentVersion
  ) {
    return { kind: "unavailable", reason: "cache" };
  }
  const read = async (
    kind: Exclude<DocumentKind, "manifest">,
    item: Reference,
  ) =>
    validateRacsDocument(
      kind,
      await cache.readJson(item.path),
      item.path,
      item.id,
    );
  const courseRefs = manifest.courses as Reference[];
  ensureUnique(courseRefs, "repoacademy.json");

  async function getCourse(item: Reference) {
    const doc = await read("course", item);
    return {
      id: doc.id,
      title: doc.title,
      description: doc.description as string,
      modules: doc.modules as Reference[],
    };
  }
  if (selection.kind === "content") {
    const courses = await Promise.all(
      courseRefs.map(async (item) => {
        const { id, title, description } = await getCourse(item);
        return { id, title, description };
      }),
    );
    return { kind: "content", reference, courses };
  }

  const courseRef = courseRefs.find((item) => item.id === selection.courseId);
  if (!courseRef) return { kind: "unavailable", reason: "selection" };
  const { modules: moduleRefs, ...course } = await getCourse(courseRef);
  ensureUnique(moduleRefs, courseRef.path);
  const modules = await Promise.all(
    moduleRefs.map(async (item) => {
      const module = await read("module", item);
      const lessons = module.lessons as Reference[];
      return { id: module.id, title: module.title, lessons };
    }),
  );
  const references = modules.flatMap((module) => module.lessons);
  ensureUnique(references, courseRef.path);
  if (references.length > 1000) {
    throw new ContentError(
      "RACS-LIM-002",
      "O curso excede o limite de aulas.",
      courseRef.path,
    );
  }
  async function getLesson(item: Reference) {
    const lesson = await read("lesson", item);
    if (
      typeof lesson.content !== "string" ||
      lesson.activities !== undefined ||
      lesson.flashcards !== undefined ||
      lesson.videos !== undefined
    ) {
      throw new ContentError(
        "RACS-VER-002",
        "Este recorte da biblioteca contém apenas aulas teóricas.",
        item.path,
      );
    }
    return {
      item: {
        id: lesson.id,
        title: lesson.title,
        required: lesson.required as boolean,
      },
      content: lesson.content,
    };
  }
  if (selection.kind === "course") {
    return {
      kind: "course",
      reference,
      course,
      modules: await Promise.all(
        modules.map(async ({ id, title, lessons }) => ({
          id,
          title,
          lessons: await Promise.all(
            lessons.map(async (lesson) => (await getLesson(lesson)).item),
          ),
        })),
      ),
    };
  }

  const index = references.findIndex(({ id }) => id === selection.lessonId);
  const selected = references[index];
  if (!selected) return { kind: "unavailable", reason: "selection" };
  async function neighbor(item: Reference | undefined) {
    if (!item) return undefined;
    try {
      return (await getLesson(item)).item;
    } catch (error) {
      if (error instanceof ContentError) return undefined;
      throw error;
    }
  }
  const lesson = await getLesson(selected);
  const [markdown, previous, next] = await Promise.all([
    cache.readMarkdown(lesson.content),
    neighbor(references[index - 1]),
    neighbor(references[index + 1]),
  ]);
  return {
    kind: "lesson",
    reference,
    course,
    lesson: lesson.item,
    markdown: validateTheoryMarkdown(markdown, lesson.content),
    previous,
    next,
  };
}
