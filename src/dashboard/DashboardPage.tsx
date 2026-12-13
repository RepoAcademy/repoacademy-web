import { useEffect, useState } from "react";
import { Link } from "react-router";
import { coursePath, quizPath, snapshotPath } from "../library/study-routes";
import { reviewPath } from "../review/review-routes";
import { summarizeReviewSchedule } from "./dashboard-metrics";
import { observeDashboard } from "./dashboard-store";
import ExperiencePanel from "./ExperiencePanel";
import styles from "./dashboard.module.css";

type Dashboard = NonNullable<
  ReturnType<NonNullable<ReturnType<typeof observeDashboard>["getValue"]>>
>;

const percent = new Intl.NumberFormat("pt-BR", {
  style: "percent",
  maximumFractionDigits: 1,
});

function ReviewSummary({ queue }: { queue: Dashboard["queue"] }) {
  const [now, setNow] = useState(Date.now);
  const { due, future, unavailableDue, unavailableFuture, nextDueAt } =
    summarizeReviewSchedule(queue, now);

  useEffect(() => {
    const update = () => setNow(Date.now());
    const delay = nextDueAt === undefined ? 60_000 : nextDueAt - Date.now();
    const timeout = window.setTimeout(
      update,
      Math.max(10, Math.min(60_000, delay)),
    );
    window.addEventListener("focus", update);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("focus", update);
    };
  }, [now, nextDueAt]);

  return (
    <section className={styles.panel} aria-labelledby="dashboard-reviews">
      <h2 id="dashboard-reviews">Revisões</h2>
      <dl className={styles.stats}>
        <div>
          <dt>Vencidas disponíveis</dt>
          <dd>{due}</dd>
        </div>
        <div>
          <dt>Futuras disponíveis</dt>
          <dd>{future}</dd>
        </div>
      </dl>
      {unavailableDue + unavailableFuture > 0 && (
        <p className={styles.meta}>
          Cartões indisponíveis: {unavailableDue} vencidos e {unavailableFuture}{" "}
          futuros.
        </p>
      )}
      <p>
        {due > 0 ? (
          <Link className={styles.action} to={reviewPath({}, true)}>
            Começar revisão
          </Link>
        ) : (
          <Link to={reviewPath()}>Ver agenda de revisões</Link>
        )}
      </p>
    </section>
  );
}

function Continuation({ dashboard }: { dashboard: Dashboard }) {
  const {
    continuation,
    nextLesson,
    latestUnavailable,
    recommendation,
    hasHistory,
  } = dashboard;
  return (
    <section
      className={`${styles.panel} ${styles.featured}`}
      aria-labelledby="dashboard-continue"
    >
      <h2 id="dashboard-continue">Continue seus estudos</h2>
      {latestUnavailable && (
        <p>
          A última aula aberta está indisponível nesta cópia. Abra a biblioteca
          para acessar o conteúdo e recuperar os arquivos.
        </p>
      )}
      {continuation ? (
        <>
          <p className={styles.itemTitle}>{continuation.title}</p>
          <p className={styles.meta}>{continuation.contentTitle}</p>
          <ul className={styles.actions}>
            {nextLesson && (
              <li>
                <Link className={styles.action} to={nextLesson.to}>
                  {nextLesson.available
                    ? "Aula recomendada"
                    : "Recuperar aula recomendada"}
                  {" · "}
                  {nextLesson.title}
                </Link>
              </li>
            )}
            <li>
              <Link
                className={nextLesson ? undefined : styles.action}
                to={continuation.to}
              >
                {continuation.completed
                  ? "Rever aula concluída"
                  : continuation.isMostRecent
                    ? "Continuar aula"
                    : "Abrir aula anterior disponível"}
              </Link>
            </li>
          </ul>
        </>
      ) : recommendation ? (
        <Link className={styles.action} to={recommendation.to}>
          Começar por {recommendation.title}
        </Link>
      ) : hasHistory ? (
        <Link to="/biblioteca">Abrir biblioteca</Link>
      ) : (
        <>
          <p>
            Explore o catálogo ou importe um curso. Seu progresso fica salvo
            neste navegador.
          </p>
          <ul className={styles.actions}>
            <li>
              <Link className={styles.action} to="/explorar">
                Explorar cursos
              </Link>
            </li>
            <li>
              <Link to="/explorar/importar">Importar conteúdo</Link>
            </li>
          </ul>
        </>
      )}
    </section>
  );
}

function ProgressLabel({
  progress,
}: {
  progress?: { completed: number; total: number };
}) {
  if (!progress) return <span>Progresso indisponível nesta cópia.</span>;
  if (!progress.total)
    return <span>Progresso não aplicável. Sem aulas obrigatórias.</span>;
  return (
    <span>
      <strong>{percent.format(progress.completed / progress.total)}</strong>
      {" · "}
      {progress.completed} de {progress.total} aulas obrigatórias concluídas
    </span>
  );
}

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<Dashboard>();
  const [readFailed, setReadFailed] = useState(false);
  useEffect(() => {
    const subscription = observeDashboard().subscribe({
      next: setDashboard,
      error: () => setReadFailed(true),
    });
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className={styles.dashboard}>
      <h1>Meu aprendizado</h1>
      {readFailed ? (
        <p role="alert">
          Não foi possível ler seus dados de estudo neste navegador.
        </p>
      ) : !dashboard ? (
        <p role="status">Carregando seus estudos…</p>
      ) : (
        <>
          <div className={styles.priorities}>
            <Continuation dashboard={dashboard} />
            <ReviewSummary queue={dashboard.queue} />
          </div>
          {dashboard.quizzes.length > 0 && (
            <section
              className={styles.panel}
              aria-labelledby="dashboard-quizzes"
            >
              <h2 id="dashboard-quizzes">Questionários em andamento</h2>
              <ul className={styles.list}>
                {dashboard.quizzes.map((quiz) => (
                  <li key={quiz.id}>
                    <Link to={quizPath(quiz.id)}>Retomar {quiz.title}</Link>
                    <p className={styles.meta}>
                      {quiz.contentTitle} · {quiz.confirmed} de {quiz.total}{" "}
                      respostas confirmadas
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <section className={styles.panel} aria-labelledby="dashboard-content">
            <h2 id="dashboard-content">Meus conteúdos</h2>
            {dashboard.contents.length === 0 ? (
              <p>
                {dashboard.hasHistory
                  ? "Você não tem conteúdos ativos. O histórico dos conteúdos removidos foi preservado."
                  : "Os cursos adicionados à biblioteca aparecerão aqui."}
              </p>
            ) : (
              <ul className={styles.list}>
                {dashboard.contents.map(
                  ({ reference, required, courses, completedLessons }) => {
                    const base = snapshotPath(reference);
                    return (
                      <li key={reference.snapshotKey}>
                        <h3>
                          <Link to={base}>{reference.title}</Link>
                        </h3>
                        <p className={styles.meta}>
                          Versão {reference.contentVersion}
                        </p>
                        <p>
                          <ProgressLabel progress={required} />
                        </p>
                        <p className={styles.meta}>
                          {completedLessons}{" "}
                          {completedLessons === 1
                            ? "aula concluída registrada"
                            : "aulas concluídas registradas"}
                        </p>
                        {courses.length > 1 && (
                          <ul className={styles.courses}>
                            {courses.map((course) => (
                              <li key={course.id}>
                                <Link to={coursePath(base, course.id)}>
                                  {course.title}
                                </Link>
                                {" · "}
                                <ProgressLabel progress={course.required} />
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  },
                )}
              </ul>
            )}
          </section>
          <section
            className={styles.panel}
            aria-labelledby="dashboard-performance"
          >
            <h2 id="dashboard-performance">Desempenho</h2>
            {dashboard.performance.confirmed > 0 ? (
              <p>
                <strong>
                  {percent.format(
                    dashboard.performance.correct /
                      dashboard.performance.confirmed,
                  )}{" "}
                  de acertos
                </strong>
                {" · "}
                {dashboard.performance.correct} de{" "}
                {dashboard.performance.confirmed} respostas válidas confirmadas
              </p>
            ) : (
              <p>
                Desempenho não disponível. Nenhuma resposta confirmada em
                conteúdos ativos.
              </p>
            )}
          </section>
          <ExperiencePanel />
        </>
      )}
    </div>
  );
}
