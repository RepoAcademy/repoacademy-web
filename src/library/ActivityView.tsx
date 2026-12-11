import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import type { QuestionAttempt, QuizKey, QuizSession } from "./quiz-contracts";
import { observeActivityHistory, startQuiz } from "./quiz-store";
import type { StudyResult } from "./read-study";
import { lessonPath, quizPath } from "./study-routes";
import styles from "./study.module.css";

type History = { session: QuizSession; attempts: QuestionAttempt[] }[];

function HistoryList({ finished }: { finished?: History }) {
  return (
    <>
      {" "}
      {finished && finished.length > 0 && (
        <section className={styles.section}>
          <h2>Histórico</h2>
          <ul>
            {finished.map(({ session, attempts }) => {
              const correct = attempts.filter((item) => item.isCorrect).length;
              return (
                <li key={session.sessionId}>
                  <Link to={quizPath(session.sessionId) + "/resultado"}>
                    {session.status === "abandoned"
                      ? "Sessão abandonada"
                      : "Resultado"}{" "}
                    · {new Date(session.updatedAt).toLocaleString("pt-BR")}
                  </Link>
                  {" · "}
                  {attempts.length}/{session.questions.length} confirmadas ·{" "}
                  {attempts.length
                    ? `${Math.round((100 * correct) / attempts.length)}% de acertos`
                    : "Sem respostas confirmadas"}
                </li>
              );
            })}
          </ul>
        </section>
      )}
    </>
  );
}

function useActivityHistory({
  snapshotKey,
  courseId,
  lessonId,
  activityId,
}: QuizKey) {
  const [history, setHistory] = useState<History>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const subscription = observeActivityHistory({
      snapshotKey,
      courseId,
      lessonId,
      activityId,
    }).subscribe({
      next: setHistory,
      error: () => setFailed(true),
    });
    return () => subscription.unsubscribe();
  }, [snapshotKey, courseId, lessonId, activityId]);
  return { history, failed };
}

export function UnavailableActivityHistory({ context }: { context: QuizKey }) {
  const { history, failed } = useActivityHistory(context);
  if (failed)
    return <p role="alert">Não foi possível consultar o histórico.</p>;
  return (
    <div className={styles.study}>
      <HistoryList
        finished={history?.filter(
          (item) => item.session.status !== "in-progress",
        )}
      />
    </div>
  );
}

export function ActivityView({
  model,
  base,
}: {
  model: Extract<StudyResult, { kind: "activity" }>;
  base: string;
}) {
  const { reference, course, lesson, activity } = model;
  const { snapshotKey } = reference;
  const courseId = course.id,
    lessonId = lesson.id,
    activityId = activity.id;
  const { history, failed } = useActivityHistory({
    snapshotKey,
    courseId,
    lessonId,
    activityId,
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function start(context: QuizKey) {
    setBusy(true);
    setError("");
    try {
      await navigate(quizPath(await startQuiz(context)));
    } catch {
      setError("Não foi possível iniciar a atividade. Tente novamente.");
    } finally {
      setBusy(false);
    }
  }

  const active = history?.find(
    (result) => result.session.status === "in-progress",
  );
  const finished = history?.filter(
    (result) => result.session.status !== "in-progress",
  );
  return (
    <>
      <p>
        <Link to={lessonPath(base, courseId, lessonId)}>
          Voltar à aula {lesson.title}
        </Link>
      </p>
      <h1>{activity.title}</h1>
      {activity.description && <p>{activity.description}</p>}
      <p>
        {activity.questions.length}{" "}
        {activity.questions.length === 1 ? "questão" : "questões"}
      </p>
      {(error || failed) && (
        <p role="alert">{error || "Não foi possível consultar o histórico."}</p>
      )}
      {active ? (
        <p>
          <Link to={quizPath(active.session.sessionId)}>
            Retomar questionário
          </Link>{" "}
          · {active.attempts.length} de {active.session.questions.length}{" "}
          confirmadas
        </p>
      ) : (
        <button
          type="button"
          className={styles.action}
          disabled={!history || busy}
          onClick={() =>
            void start({ snapshotKey, courseId, lessonId, activityId })
          }
        >
          {finished?.length ? "Refazer questionário" : "Iniciar questionário"}
        </button>
      )}
      <HistoryList finished={finished} />
    </>
  );
}
