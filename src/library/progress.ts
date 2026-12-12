import type { LessonProgress } from "./learning-contracts";
import type { ModuleItem } from "./read-study";

type Lesson = ModuleItem["lessons"][number];

export function lessonStatus(
  lesson: Lesson,
  record: LessonProgress | undefined,
) {
  return record?.lessonRevision === lesson.revision ? record.status : undefined;
}

export function requiredProgress(
  lessons: Lesson[],
  records: ReadonlyMap<string, LessonProgress>,
) {
  let completed = 0;
  const required = new Set<string>();
  for (const lesson of lessons) {
    if (!lesson.required || required.has(lesson.id)) continue;
    required.add(lesson.id);
    if (lessonStatus(lesson, records.get(lesson.id)) === "completed") {
      completed++;
    }
  }
  return { completed, total: required.size };
}
