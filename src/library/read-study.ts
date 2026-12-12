import type { Activity } from "../content/activity";
import type { FlashcardDefinition } from "../content/flashcards";
import { ContentError } from "../content/contracts";
import type { Reference } from "../content/contracts";
import type { DocumentKind, RacsDocument } from "../content/racs-structure";
import type { TheoryMarkdown } from "../content/theory-markdown";
import { lessonVideos } from "../content/youtube";
import type { LessonVideo } from "../content/youtube";
import type { LibraryReference } from "./contracts";
import type { StudySelection } from "./study-routes";

type CourseItem = { id: string; title: string; description: string };
type LessonItem = {
  id: string;
  revision: number;
  title: string;
  required: boolean;
};
export type ModuleItem = { id: string; title: string; lessons: LessonItem[] };

type TrailItem = {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  prerequisites: string[];
  courseIds: string[];
};
export type CourseOutline = CourseItem & { modules: ModuleItem[] };
type StudyVideo = LessonVideo & { caption?: TheoryMarkdown };
export type StudyResult =
  | {
      kind: "unavailable";
      reason: "absent" | "removed" | "cache" | "selection";
    }
  | {
      kind: "content";
      reference: LibraryReference;
      courses: CourseItem[];
      trails: TrailItem[];
      outlines?: (CourseOutline | null)[];
    }
  | {
      kind: "trail";
      reference: LibraryReference;
      trail: TrailItem;
      courses: CourseOutline[];
    }
  | {
      kind: "course";
      reference: LibraryReference;
      course: CourseItem;
      modules: ModuleItem[];
    }
  | {
      kind: "activity";
      reference: LibraryReference;
      course: CourseItem;
      lesson: LessonItem;
      activity: Activity;
    }
  | {
      kind: "flashcards";
      reference: LibraryReference;
      course: CourseItem;
      lesson: LessonItem;
      path: string;
      cards: FlashcardDefinition[];
    }
  | {
      kind: "lesson";
      reference: LibraryReference;
      course: CourseItem;
      lesson: LessonItem;
      markdown?: TheoryMarkdown;
      theoryMissing: boolean;
      videos: StudyVideo[];
      hasFlashcards: boolean;
      activities: { id: string; title: string; available: boolean }[];
      previous?: LessonItem;
      next?: LessonItem;
    };

export interface StudyCache {
  readDocument(
    kind: DocumentKind,
    path: string,
    id: string,
    localOnly?: boolean,
  ): Promise<RacsDocument>;
  readFlashcards(path: string): Promise<FlashcardDefinition[]>;
  readMarkdown(path: string): Promise<TheoryMarkdown>;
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
  selection: StudySelection,
  cache: StudyCache,
): Promise<StudyResult> {
  const manifest = await cache.readDocument(
    "manifest",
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
    localOnly?: boolean,
  ) => cache.readDocument(kind, item.path, item.id, localOnly);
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
  const trailRefs = (manifest.trails ?? []) as Reference[];
  ensureUnique(trailRefs, "repoacademy.json");
  const coursesById = new Map(courseRefs.map((ref) => [ref.id, ref]));
  async function getTrail(item: Reference): Promise<TrailItem> {
    const trail = await read("trail", item);
    const courseIds = trail.courses as string[];
    if (courseIds.some((id) => !coursesById.has(id))) {
      throw new ContentError(
        "RACS-SEM-002",
        "A trilha referencia um curso ausente.",
        item.path,
      );
    }
    return {
      id: trail.id,
      title: trail.title,
      description: trail.description as string,
      objectives: trail.objectives as string[],
      prerequisites: (trail.prerequisites ?? []) as string[],
      courseIds,
    };
  }
  if (selection.kind === "content" && !selection.includeOutlines) {
    const [courses, trails] = await Promise.all([
      Promise.all(
        courseRefs.map(async (item) => {
          const { id, title, description } = await getCourse(item);
          return { id, title, description };
        }),
      ),
      Promise.all(trailRefs.map(getTrail)),
    ]);
    return { kind: "content", reference, courses, trails };
  }

  async function courseStructure(courseRef: Reference) {
    const { modules: moduleRefs, ...course } = await getCourse(courseRef);
    ensureUnique(moduleRefs, courseRef.path);
    if (moduleRefs.length > 100) {
      throw new ContentError(
        "RACS-LIM-002",
        "O curso excede o limite de módulos.",
        courseRef.path,
      );
    }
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

    return { course, modules, references };
  }

  async function getLesson(item: Reference, localOnly?: boolean) {
    const lesson = await read("lesson", item, localOnly);
    return {
      item: {
        id: lesson.id,
        revision: lesson.revision as number,
        title: lesson.title,
        required: lesson.required as boolean,
      },
      content: lesson.content as string | undefined,
      flashcards: lesson.flashcards as string | undefined,
      activities: (lesson.activities ?? []) as Reference[],
      videos: lessonVideos(lesson.videos, item.path),
    };
  }
  function outline(
    modules: Awaited<ReturnType<typeof courseStructure>>["modules"],
  ) {
    return Promise.all(
      modules.map(async ({ id, title, lessons }) => ({
        id,
        title,
        lessons: await Promise.all(
          lessons.map(async (lesson) => (await getLesson(lesson)).item),
        ),
      })),
    );
  }

  if (selection.kind === "content") {
    const outlines = await Promise.all(
      courseRefs.map(async (item) => {
        try {
          const structure = await courseStructure(item);
          return {
            ...structure.course,
            modules: await outline(structure.modules),
          };
        } catch (error) {
          if (error instanceof ContentError) return null;
          throw error;
        }
      }),
    );
    return { kind: "content", reference, courses: [], trails: [], outlines };
  }

  if (selection.kind === "trail") {
    const item = trailRefs.find(({ id }) => id === selection.trailId);
    if (!item) return { kind: "unavailable", reason: "selection" };
    const trail = await getTrail(item);
    const courses = await Promise.all(
      trail.courseIds.map(async (id) => {
        const structure = await courseStructure(coursesById.get(id)!);
        return {
          ...structure.course,
          modules: await outline(structure.modules),
        };
      }),
    );
    return { kind: "trail", reference, trail, courses };
  }

  const courseRef = coursesById.get(selection.courseId);
  if (!courseRef) return { kind: "unavailable", reason: "selection" };
  const { course, modules, references } = await courseStructure(courseRef);
  if (selection.kind === "course")
    return {
      kind: "course",
      reference,
      course,
      modules: await outline(modules),
    };

  const index = references.findIndex(({ id }) => id === selection.lessonId);
  const selected = references[index];
  if (!selected) return { kind: "unavailable", reason: "selection" };
  async function neighbor(item: Reference | undefined) {
    if (!item) return undefined;
    try {
      return (await getLesson(item, true)).item;
    } catch (error) {
      if (error instanceof ContentError) return undefined;
      throw error;
    }
  }
  const lesson = await getLesson(selected);
  if (selection.kind === "flashcards") {
    if (!lesson.flashcards) return { kind: "unavailable", reason: "selection" };
    return {
      kind: "flashcards",
      reference,
      course,
      lesson: lesson.item,
      path: lesson.flashcards,
      cards: await cache.readFlashcards(lesson.flashcards),
    };
  }
  ensureUnique(lesson.activities, selected.path);
  if (selection.kind === "activity") {
    const resource = lesson.activities.find(
      ({ id }) => id === selection.activityId,
    );
    if (!resource) return { kind: "unavailable", reason: "selection" };
    const activity = (await read("activity", resource)) as RacsDocument &
      Activity;
    return {
      kind: "activity",
      reference,
      course,
      lesson: lesson.item,
      activity,
    };
  }
  async function optionalMarkdown(path: string | undefined) {
    if (!path) return undefined;
    try {
      return await cache.readMarkdown(path);
    } catch (error) {
      if (error instanceof ContentError) return undefined;
      throw error;
    }
  }
  const [markdown, videos, activities, previous, next] = await Promise.all([
    lesson.videos.length || lesson.activities.length || lesson.flashcards
      ? optionalMarkdown(lesson.content)
      : cache.readMarkdown(lesson.content!),
    Promise.all(
      lesson.videos.map(async (video) => ({
        ...video,
        caption: await optionalMarkdown(video.transcript),
      })),
    ),
    Promise.all(
      lesson.activities.map(async (item) => {
        try {
          const found = await read(
            "activity",
            item,
            Boolean(lesson.content || lesson.videos.length),
          );
          return { id: item.id, title: found.title, available: true };
        } catch (error) {
          if (!(error instanceof ContentError)) throw error;
          return { id: item.id, title: item.id, available: false };
        }
      }),
    ),
    neighbor(references[index - 1]),
    neighbor(references[index + 1]),
  ]);
  if (
    !markdown &&
    videos.length === 0 &&
    !activities.some((item) => item.available)
  ) {
    if (!lesson.flashcards) return { kind: "unavailable", reason: "cache" };
    await cache.readFlashcards(lesson.flashcards);
  }
  return {
    kind: "lesson",
    reference,
    course,
    lesson: lesson.item,
    markdown,
    theoryMissing: Boolean(lesson.content && !markdown),
    videos,
    activities,
    hasFlashcards: Boolean(lesson.flashcards),
    previous,
    next,
  };
}
