import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";
import { TheoryLesson } from "../content/TheoryLesson";
import { ContentError } from "../content/contracts";
import { observeStudy } from "./observe-study";
import type { StudyResult } from "./read-study";
import { recoverStudy } from "./study-cache";
import { coursePath, lessonPath, parseStudyRoute } from "./study-routes";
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
}: {
  reason: keyof typeof messages;
  recover?: () => void;
  recovering?: boolean;
  recoveryError?: string;
}) {
  return (
    <section className={styles.study}>
      <h1>Conteúdo indisponível</h1>
      <p role="alert">{messages[reason]}</p>
      {recover && (
        <p>
          <button
            type="button"
            className={styles.recover}
            onClick={recover}
            disabled={recovering}
          >
            Recuperar arquivos da revisão
          </button>
        </p>
      )}
      {recovering && <p role="status">Recuperando arquivos do GitHub…</p>}
      {recoveryError && <p role="alert">{recoveryError}</p>}
      <Link to="/biblioteca">Voltar à biblioteca</Link>
    </section>
  );
}

function StudyView({ route }: { route: Route }) {
  const [result, setResult] = useState<StudyResult | null>(null);
  const [storageFailed, setStorageFailed] = useState(false);
  const [recovering, setRecovering] = useState(false);
  const [recoveryError, setRecoveryError] = useState("");
  const pending = useRef<AbortController | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const { base, snapshotKey, selection } = route;

  useEffect(
    () =>
      observeStudy(snapshotKey, selection, setResult, () =>
        setStorageFailed(true),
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
      <Unavailable
        reason={result.reason}
        recover={result.reason === "cache" ? recover : undefined}
        recovering={result.reason === "cache" && recovering}
        recoveryError={result.reason === "cache" ? recoveryError : undefined}
      />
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
        <section aria-labelledby="saved-modules" className={styles.section}>
          <h2 id="saved-modules">Módulos</h2>
          {result.modules.map((module, index) => (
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
              <ol className={styles.lessons}>
                {module.lessons.map((lesson) => (
                  <li key={lesson.id}>
                    <Link to={lessonPath(base, result.course.id, lesson.id)}>
                      {lesson.title}
                    </Link>
                    {!lesson.required && (
                      <small className={styles.meta}>Opcional</small>
                    )}
                  </li>
                ))}
              </ol>
            </details>
          ))}
        </section>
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
      <div className={styles.theory}>
        <TheoryLesson markdown={result.markdown} />
      </div>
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

export default function StudyPage() {
  const route = parseStudyRoute(useParams());
  if (!route) return <Unavailable reason="address" />;
  return (
    <StudyView
      key={JSON.stringify([route.snapshotKey, route.selection])}
      route={route}
    />
  );
}
