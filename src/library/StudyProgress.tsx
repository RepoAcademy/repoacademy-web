import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  completeLesson,
  observeCourseLearning,
  observeLessonLearning,
  recordLessonAccess,
} from "./learning-store";
import type {
  LessonAdmission,
  LessonProgress,
  StudyPosition,
} from "./learning-contracts";
import type { StudyResult } from "./read-study";
import { lessonStatus, requiredProgress } from "./progress";
import { lessonPath } from "./study-routes";
import styles from "./study.module.css";

export function CourseLessons({
  base,
  result,
}: {
  base: string;
  result: Extract<StudyResult, { kind: "course" }>;
}) {
  const [data, setData] = useState<{
    position?: StudyPosition;
    progress: Map<string, LessonProgress>;
  }>();
  const [readFailed, setReadFailed] = useState(false);
  const { course, modules, reference } = result;
  useEffect(() => {
    const subscription = observeCourseLearning(
      reference.snapshotKey,
      course.id,
    ).subscribe({
      next: setData,
      error: () => setReadFailed(true),
    });
    return () => subscription.unsubscribe();
  }, [reference.snapshotKey, course.id]);
  const lessons = modules.flatMap(({ lessons }) => lessons);
  const statuses = new Map(
    lessons.map((lesson) => [
      lesson.id,
      lessonStatus(lesson, data?.progress.get(lesson.id)),
    ]),
  );
  const { completed: done, total } = requiredProgress(
    lessons,
    data?.progress ?? new Map(),
  );
  const resume = lessons.find(
    (lesson) => lesson.id === data?.position?.lessonId,
  );
  return (
    <>
      {readFailed && (
        <p role="alert">Não foi possível consultar o progresso salvo.</p>
      )}
      {data && (
        <>
          <p>
            {total
              ? `${done} de ${total} aulas obrigatórias concluídas`
              : "Este curso não tem aulas obrigatórias."}
          </p>
          {resume && (
            <p>
              <Link to={lessonPath(base, course.id, resume.id)}>
                Continuar aula: {resume.title}
              </Link>
            </p>
          )}
        </>
      )}
      <section aria-labelledby="saved-modules" className={styles.section}>
        <h2 id="saved-modules">Módulos</h2>
        {modules.map((module, index) => (
          <details
            key={module.id}
            className={styles.module}
            open={index === 0 ? true : undefined}
          >
            <summary>
              {module.title}{" "}
              <span className={styles.meta}>
                · {module.lessons.length}{" "}
                {module.lessons.length === 1 ? "aula" : "aulas"}
              </span>
            </summary>
            {data && (
              <ModuleProgress
                lessons={module.lessons}
                progress={data.progress}
              />
            )}
            <ol className={styles.lessons}>
              {module.lessons.map((lesson) => {
                const status = statuses.get(lesson.id);
                return (
                  <li key={lesson.id}>
                    <Link to={lessonPath(base, course.id, lesson.id)}>
                      {lesson.title}
                    </Link>
                    {!lesson.required && (
                      <small className={styles.meta}>Opcional</small>
                    )}
                    {status && (
                      <small className={styles.meta}>
                        {status === "completed" ? "Concluída" : "Em andamento"}
                      </small>
                    )}
                  </li>
                );
              })}
            </ol>
          </details>
        ))}
      </section>
    </>
  );
}

function ModuleProgress({
  lessons,
  progress,
}: {
  lessons: Parameters<typeof requiredProgress>[0];
  progress: ReadonlyMap<string, LessonProgress>;
}) {
  const { completed, total } = requiredProgress(lessons, progress);
  return (
    <p className={styles.meta}>
      {total
        ? `${completed} de ${total} obrigatórias concluídas`
        : "Sem aulas obrigatórias."}
    </p>
  );
}

export function LessonCompletion({
  admission,
}: {
  admission: LessonAdmission;
}) {
  const {
    snapshotKey,
    courseId,
    lessonId,
    lessonRevision,
    entryVersion,
    generation,
  } = admission;
  const [accessedAt] = useState(() => Date.now());
  const [progress, setProgress] = useState<LessonProgress>();
  const [positionFailed, setPositionFailed] = useState(false);
  const [progressFailed, setProgressFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const [reward, setReward] = useState<number>();
  const pending = useRef(false);
  useEffect(() => {
    let listening = true;
    const current = {
      snapshotKey,
      courseId,
      lessonId,
      lessonRevision,
      entryVersion,
      generation,
    };
    const subscription = observeLessonLearning(current).subscribe({
      next(record) {
        setProgress(record);
        setReady(true);
      },
      error: () => setProgressFailed(true),
    });
    void recordLessonAccess(current, accessedAt).catch(() => {
      if (listening) setPositionFailed(true);
    });
    return () => {
      listening = false;
      subscription.unsubscribe();
    };
  }, [
    snapshotKey,
    courseId,
    lessonId,
    lessonRevision,
    entryVersion,
    generation,
    accessedAt,
  ]);

  const completed =
    progress?.status === "completed" &&
    progress.lessonRevision === lessonRevision;
  async function conclude() {
    if (pending.current || completed) return;
    pending.current = true;
    setSaving(true);
    setSaveFailed(false);
    try {
      setReward(await completeLesson(admission));
    } catch {
      setSaveFailed(true);
    } finally {
      pending.current = false;
      setSaving(false);
    }
  }

  return (
    <div className={styles.completion}>
      {positionFailed && (
        <p role="alert">
          A aula pode ser lida. A posição de estudo não foi salva.
        </p>
      )}
      {progressFailed && (
        <p role="alert">Não foi possível consultar a conclusão desta aula.</p>
      )}
      {saveFailed && !completed && (
        <p role="alert">
          Não foi possível salvar a conclusão. Tente novamente.
        </p>
      )}
      {completed || reward !== undefined ? (
        <p role="status">Aula concluída.{reward ? ` +${reward} XP` : ""}</p>
      ) : (
        <button
          type="button"
          className={styles.action}
          onClick={() => void conclude()}
          disabled={!ready || saving}
        >
          {saving ? "Salvando conclusão…" : "Concluir aula"}
        </button>
      )}
    </div>
  );
}
