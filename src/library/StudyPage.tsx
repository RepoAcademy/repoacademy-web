import { ActivityView, UnavailableActivityHistory } from "./ActivityView";
import { reviewPath } from "../review/review-routes";
import { NewCards } from "../review/NewCards";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { LessonVideos } from "./LessonVideos";
import { TrailStudy } from "./TrailStudy";
import { TheoryLesson } from "../content/TheoryLesson";
import { ContentError } from "../content/contracts";
import type { LessonAdmission } from "./learning-contracts";
import { observeStudy } from "./observe-study";
import type { StudyResult } from "./read-study";
import { recoverStudy } from "./study-cache";
import {
  activityPath,
  coursePath,
  flashcardsPath,
  lessonPath,
  parseStudyRoute,
  trailPath,
} from "./study-routes";
import { CourseLessons, LessonCompletion } from "./StudyProgress";
import styles from "./study.module.css";

type Route = NonNullable<ReturnType<typeof parseStudyRoute>>;
const messages = {
  absent: "Esta revisão não está na sua biblioteca.",
  removed: "Esta revisão foi removida da sua biblioteca.",
  cache: "Os arquivos desta revisão não estão disponíveis nesta cópia local.",
  selection: "O curso ou a aula não pertence a esta revisão.",
  storage: "Não foi possível ler o armazenamento local.",
  address: "O endereço do conteúdo está incompleto ou é inválido.",
};

function Unavailable({
  reason,
  recover,
  recovering,
  recoveryError,
  courseUrl,
}: {
  reason: keyof typeof messages;
  recover?: () => void;
  recovering?: boolean;
  recoveryError?: string;
  courseUrl?: string;
}) {
  return (
    <section className={styles.study}>
      <h1>Conteúdo indisponível</h1>
      <p role="alert">{messages[reason]}</p>
      {recover && (
        <p>
          <button
            type="button"
            className={styles.action}
            onClick={recover}
            disabled={recovering}
          >
            Recuperar arquivos da revisão
          </button>
        </p>
      )}
      {recovering && <p role="status">Recuperando arquivos do GitHub…</p>}
      {recoveryError && <p role="alert">{recoveryError}</p>}
      {courseUrl && (
        <p>
          <Link to={courseUrl}>Voltar ao curso</Link>
        </p>
      )}
      <Link to="/biblioteca">Voltar à biblioteca</Link>
    </section>
  );
}

function LessonOutline({
  snapshotKey,
  base,
  courseId,
}: {
  snapshotKey: string;
  base: string;
  courseId: string;
}) {
  const [open, setOpen] = useState(false);
  const [result, setResult] = useState<StudyResult>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!open) return;
    return observeStudy(
      snapshotKey,
      { kind: "course", courseId },
      setResult,
      () => setFailed(true),
    );
  }, [open, snapshotKey, courseId]);
  return (
    <details
      className={styles.module}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary>Aulas do curso</summary>
      {open && (
        <div className={styles.outline}>
          {result?.kind === "course" ? (
            <CourseLessons base={base} result={result} />
          ) : failed || result?.kind === "unavailable" ? (
            <p>Estrutura do curso indisponível nesta cópia.</p>
          ) : (
            <p role="status">Carregando aulas…</p>
          )}
        </div>
      )}
    </details>
  );
}

function StudyView({ route }: { route: Route }) {
  const [view, setView] = useState<{
    result: StudyResult;
    admission?: LessonAdmission;
  }>();
  const { result, admission } = view ?? {};
  const [storageFailed, setStorageFailed] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [recoveryError, setRecoveryError] = useState("");
  const pending = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { base, snapshotKey, selection } = route;

  useEffect(
    () =>
      observeStudy(
        snapshotKey,
        selection,
        (result, admission) => setView({ result, admission }),
        () => setStorageFailed(true),
      ),
    [selection, snapshotKey],
  );
  useEffect(() => () => pending.current?.abort(), []);

  async function recover() {
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setRecovering(true);
    setRecoveryError("");
    try {
      await recoverStudy(snapshotKey, selection, controller.signal);
    } catch (error) {
      if (!controller.signal.aborted)
        setRecoveryError(
          error instanceof ContentError
            ? error.message
            : "Não foi possível recuperar os arquivos. Tente novamente.",
        );
    } finally {
      pending.current = null;
      if (!controller.signal.aborted) setRecovering(false);
    }
  }
  const kind = result?.kind;
  useEffect(() => {
    if (kind && kind !== "unavailable") heading.current?.focus();
  }, [kind]);

  if (storageFailed) return <Unavailable reason="storage" />;
  if (!result) return <p role="status">Carregando conteúdo salvo…</p>;
  if (result.kind === "unavailable")
    return (
      <>
        <Unavailable
          reason={result.reason}
          recover={result.reason === "cache" ? recover : undefined}
          recovering={result.reason === "cache" && recovering}
          recoveryError={result.reason === "cache" ? recoveryError : undefined}
          courseUrl={
            selection.kind === "lesson" &&
            (result.reason === "cache" || result.reason === "selection")
              ? coursePath(base, selection.courseId)
              : undefined
          }
        />
        {selection.kind === "activity" && result.reason === "cache" && (
          <UnavailableActivityHistory
            context={{
              snapshotKey,
              courseId: selection.courseId,
              lessonId: selection.lessonId,
              activityId: selection.activityId,
            }}
          />
        )}
      </>
    );

  if (result.kind === "content") {
    return (
      <section className={styles.study}>
        <nav className={styles.context} aria-label="Caminho do conteúdo">
          <Link to="/biblioteca">Biblioteca</Link>
        </nav>
        <h1 ref={heading} tabIndex={-1}>
          {result.reference.title}
        </h1>
        <p className={styles.lead}>{result.reference.description}</p>
        <p className={styles.meta}>
          {result.reference.owner}/{result.reference.repository} · Versão{" "}
          {result.reference.contentVersion} ·{" "}
          <code>{result.reference.commitSha.slice(0, 12)}</code>
        </p>
        <p>
          <Link to={reviewPath({ snapshotKey })}>Revisões deste conteúdo</Link>
        </p>
        {result.trails.length > 0 && (
          <section aria-labelledby="saved-trails" className={styles.section}>
            <h2 id="saved-trails">Trilhas</h2>
            <ul className={styles.rows}>
              {result.trails.map((trail) => (
                <li key={trail.id}>
                  <h3>
                    <Link to={trailPath(base, trail.id)}>{trail.title}</Link>
                  </h3>
                  <p>{trail.description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        <section aria-labelledby="saved-courses" className={styles.section}>
          <h2 id="saved-courses">Cursos</h2>
          <ul className={styles.rows}>
            {result.courses.map((course) => (
              <li key={course.id}>
                <h3>
                  <Link to={coursePath(base, course.id)}>{course.title}</Link>
                </h3>
                <p>{course.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </section>
    );
  }

  if (result.kind === "flashcards")
    return <NewCards base={base} model={result} />;

  if (result.kind === "activity") {
    return (
      <section className={styles.study}>
        <ActivityView base={base} model={result} />
      </section>
    );
  }

  if (result.kind === "trail") {
    return (
      <section className={styles.study}>
        <nav className={styles.context} aria-label="Caminho da trilha">
          <Link to={base}>{result.reference.title}</Link>
        </nav>
        <h1 ref={heading} tabIndex={-1}>
          {result.trail.title}
        </h1>
        <TrailStudy base={base} result={result} />
      </section>
    );
  }

  if (result.kind === "course") {
    return (
      <section className={styles.study}>
        <nav className={styles.context} aria-label="Caminho do conteúdo">
          <Link to={base}>{result.reference.title}</Link>
        </nav>
        <h1 ref={heading} tabIndex={-1}>
          {result.course.title}
        </h1>
        <p className={styles.lead}>{result.course.description}</p>
        <p>
          <Link to={reviewPath({ snapshotKey, courseId: result.course.id })}>
            Revisões deste curso
          </Link>
        </p>
        <CourseLessons base={base} result={result} />
      </section>
    );
  }

  return (
    <article className={styles.study}>
      <nav className={styles.context} aria-label="Caminho da aula">
        <Link to={coursePath(base, result.course.id)}>
          Voltar ao curso {result.course.title}
        </Link>
      </nav>
      <h1 ref={heading} tabIndex={-1}>
        {result.lesson.title}
      </h1>
      <LessonOutline
        snapshotKey={snapshotKey}
        base={base}
        courseId={result.course.id}
      />
      {result.markdown && (
        <div className={styles.theory}>
          <TheoryLesson markdown={result.markdown} />
        </div>
      )}
      {result.theoryMissing && (
        <p role="alert">Teoria indisponível nesta cópia.</p>
      )}
      {result.hasFlashcards && (
        <section className={styles.section}>
          <h2>Flashcards</h2>
          <Link to={flashcardsPath(base, result.course.id, result.lesson.id)}>
            Abrir cartões da aula
          </Link>
        </section>
      )}
      {result.activities.length > 0 && (
        <section className={styles.section} aria-labelledby="lesson-activities">
          <h2 id="lesson-activities">Exercícios</h2>
          <ul>
            {result.activities.map((activity) => (
              <li key={activity.id}>
                <Link
                  to={activityPath(
                    base,
                    result.course.id,
                    result.lesson.id,
                    activity.id,
                  )}
                >
                  {activity.title}
                </Link>
                {!activity.available && " · Arquivo indisponível nesta cópia"}
              </li>
            ))}
          </ul>
        </section>
      )}
      {result.videos.length > 0 && <LessonVideos videos={result.videos} />}
      {(result.theoryMissing ||
        result.videos.some((video) => video.transcript && !video.caption)) && (
        <div>
          <button
            type="button"
            className={styles.action}
            disabled={recovering}
            onClick={() => void recover()}
          >
            {recovering
              ? "Recuperando arquivos…"
              : "Recuperar arquivos da revisão"}
          </button>
          {recoveryError && <p role="alert">{recoveryError}</p>}
        </div>
      )}
      {admission ? (
        <LessonCompletion
          key={JSON.stringify([admission.generation, admission.entryVersion])}
          admission={admission}
        />
      ) : (
        <p role="alert">
          Não foi possível salvar a posição ou a conclusão desta aula.
        </p>
      )}
      {(result.previous || result.next) && (
        <nav className={styles.sequence} aria-label="Sequência de aulas">
          {result.previous && (
            <Link
              rel="prev"
              to={lessonPath(base, result.course.id, result.previous.id)}
            >
              Anterior: {result.previous.title}
            </Link>
          )}
          {result.next && (
            <Link
              rel="next"
              to={lessonPath(base, result.course.id, result.next.id)}
            >
              Próxima: {result.next.title}
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}

export default function StudyPage({
  flashcards = false,
}: {
  flashcards?: boolean;
}) {
  const route = parseStudyRoute(useParams(), flashcards);
  if (!route) return <Unavailable reason="address" />;
  return (
    <StudyView
      key={JSON.stringify([route.snapshotKey, route.selection])}
      route={route}
    />
  );
}
