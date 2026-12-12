import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { StudyPosition, LessonProgress } from "./learning-contracts";
import { observeTrailLearning } from "./learning-store";
import type { StudyResult } from "./read-study";
import { lessonStatus, requiredProgress } from "./progress";
import { coursePath, lessonPath } from "./study-routes";
import styles from "./study.module.css";

export function TrailStudy({
  base,
  result,
}: {
  base: string;
  result: Extract<StudyResult, { kind: "trail" }>;
}) {
  const { trail, courses, reference } = result;
  const [learning, setLearning] = useState<{
    positions: (StudyPosition | undefined)[];
    progress: LessonProgress[];
  }>();
  const [readFailed, setReadFailed] = useState(false);
  useEffect(() => {
    const subscription = observeTrailLearning(
      reference.snapshotKey,
      trail.courseIds,
    ).subscribe({
      next: setLearning,
      error: () => setReadFailed(true),
    });
    return () => subscription.unsubscribe();
  }, [reference.snapshotKey, trail.courseIds]);

  const key = (courseId: string, lessonId: string) =>
    JSON.stringify([courseId, lessonId]);
  const entries = courses.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({ ...lesson, courseId: course.id })),
    ),
  );
  const records = new Map<string, Map<string, LessonProgress>>();
  for (const progress of learning?.progress ?? []) {
    const lessons = records.get(progress.courseId) ?? new Map();
    lessons.set(progress.lessonId, progress);
    records.set(progress.courseId, lessons);
  }
  const { completed, total } = courses.reduce(
    (sum, course) => {
      const lessons = course.modules.flatMap((module) => module.lessons);
      const progress = requiredProgress(
        lessons,
        records.get(course.id) ?? new Map(),
      );
      return {
        completed: sum.completed + progress.completed,
        total: sum.total + progress.total,
      };
    },
    { completed: 0, total: 0 },
  );
  const pending = entries.find(
    (lesson) =>
      lesson.required &&
      lessonStatus(lesson, records.get(lesson.courseId)?.get(lesson.id)) !==
        "completed",
  );
  const positions = new Map(
    learning?.positions.flatMap((position) =>
      position
        ? [
            [
              key(position.courseId, position.lessonId),
              position.updatedAt,
            ] as const,
          ]
        : [],
    ),
  );
  const resume = entries.reduce<(typeof entries)[number] | undefined>(
    (latest, lesson) => {
      const access = positions.get(key(lesson.courseId, lesson.id));
      return access !== undefined &&
        (!latest ||
          access > (positions.get(key(latest.courseId, latest.id)) ?? 0))
        ? lesson
        : latest;
    },
    undefined,
  );
  const recommendation = pending ?? (!total ? entries[0] : undefined);

  return (
    <>
      <p className={styles.lead}>{trail.description}</p>
      {trail.objectives.length > 0 && (
        <section>
          <h2>Objetivos</h2>
          <ul>
            {trail.objectives.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      {trail.prerequisites.length > 0 && (
        <section>
          <h2>Pré-requisitos</h2>
          <ul>
            {trail.prerequisites.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      {readFailed && (
        <p role="alert">Não foi possível consultar o progresso da trilha.</p>
      )}
      {learning && (
        <>
          <p>
            {total
              ? `${completed} de ${total} aulas obrigatórias concluídas`
              : "Esta trilha não tem aulas obrigatórias."}
          </p>
          {resume && (
            <p>
              <Link to={lessonPath(base, resume.courseId, resume.id)}>
                Continuar aula: {resume.title}
              </Link>
            </p>
          )}
          {recommendation && recommendation !== resume && (
            <p>
              <Link
                to={lessonPath(
                  base,
                  recommendation.courseId,
                  recommendation.id,
                )}
              >
                Aula recomendada: {recommendation.title}
              </Link>
            </p>
          )}
        </>
      )}
      <section className={styles.section} aria-labelledby="trail-courses">
        <h2 id="trail-courses">Cursos da trilha</h2>
        <ol>
          {courses.map((course) => (
            <li key={course.id}>
              <Link to={coursePath(base, course.id)}>{course.title}</Link>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
