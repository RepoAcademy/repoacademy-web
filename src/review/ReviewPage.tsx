import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { flashcardsPath, snapshotPath } from "../library/study-routes";
import styles from "../library/study.module.css";
import { CardStudy } from "./CardStudy";
import { cardKey } from "./review-contracts";
import { reviewPath } from "./review-routes";
import { observeReviewQueue } from "./review-store";

type Queue = NonNullable<
  ReturnType<NonNullable<ReturnType<typeof observeReviewQueue>["getValue"]>>
>;
type QueueItem = Queue[number];

function ReviewSession({ due, back }: { due: Queue; back: string }) {
  const [selected, setSelected] = useState<QueueItem | undefined>(() => due[0]);
  const [evaluated, setEvaluated] = useState(0);
  const [skipped, setSkipped] = useState(new Set<string>());
  const current = selected && JSON.stringify(cardKey(selected.state));
  function advance() {
    if (!current) return;
    const excluded = new Set([...skipped, current]);
    setSkipped(excluded);
    setSelected(
      due.find((item) => !excluded.has(JSON.stringify(cardKey(item.state)))),
    );
  }
  return (
    <>
      <p>
        <Link to={back}>Voltar à agenda</Link>
      </p>
      <h1>Revisar cartões</h1>
      {selected && current ? (
        <>
          <p>{selected.reference?.title ?? selected.state.courseId}</p>
          <CardStudy
            key={current}
            context={selected.state}
            mode="due"
            onNext={advance}
            onSaved={() => setEvaluated((value) => value + 1)}
          />
          {selected.reference && (
            <p>
              <Link
                to={flashcardsPath(
                  snapshotPath(selected.reference),
                  selected.state.courseId,
                  selected.state.lessonId,
                )}
              >
                Abrir cartões da aula
              </Link>
            </p>
          )}
        </>
      ) : (
        <p role="status">
          {evaluated
            ? `${evaluated} ${evaluated === 1 ? "avaliação salva" : "avaliações salvas"} nesta sessão.`
            : "Nenhum cartão vencido disponível para revisar."}
        </p>
      )}
    </>
  );
}

const periods = [
  "Restante de hoje",
  "Amanhã",
  "Demais dias dos próximos 7 dias",
  "Depois",
] as const;

function futureGroups(future: Queue, now: number) {
  const midnight = (offset: number) => {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() + offset);
    return date.getTime();
  };
  const boundaries = [midnight(1), midnight(2), midnight(8), Infinity];
  const counts = [0, 0, 0, 0];
  for (const { state } of future) {
    const group = boundaries.findIndex((limit) => state.dueAt < limit);
    if (group >= 0) counts[group] = (counts[group] ?? 0) + 1;
  }
  return periods.map((label, index) => ({ label, count: counts[index] }));
}

export default function ReviewPage({ study = false }: { study?: boolean }) {
  const [search] = useSearchParams();
  const scope = {
    snapshotKey: search.get("conteudo") ?? undefined,
    courseId: search.get("curso") ?? undefined,
    lessonId: search.get("aula") ?? undefined,
  };
  const [queue, setQueue] = useState<Queue>();
  const [failed, setFailed] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const subscription = observeReviewQueue().subscribe({
      next: setQueue,
      error: () => setFailed(true),
    });
    return () => subscription.unsubscribe();
  }, []);
  useEffect(() => {
    const update = () => setNow(Date.now());
    const closest =
      queue?.reduce(
        (next, { state, status }) =>
          status === "available" && state.dueAt > now
            ? Math.min(next, state.dueAt)
            : next,
        now + 60_000,
      ) ?? now + 60_000;
    const interval = window.setTimeout(
      update,
      Math.max(10, Math.min(60_000, closest - Date.now())),
    );
    window.addEventListener("focus", update);
    return () => {
      window.clearTimeout(interval);
      window.removeEventListener("focus", update);
    };
  }, [now, queue]);
  const inScope =
    queue?.filter(
      ({ state }) =>
        (!scope.snapshotKey || scope.snapshotKey === state.snapshotKey) &&
        (!scope.courseId || scope.courseId === state.courseId) &&
        (!scope.lessonId || scope.lessonId === state.lessonId),
    ) ?? [];
  const due = inScope.filter(
    ({ state, status }) => status === "available" && state.dueAt <= now,
  );
  const future = inScope.filter(
    ({ state, status }) => status === "available" && state.dueAt > now,
  );
  const suspended = inScope.filter(
    ({ status }) => status === "suspended",
  ).length;
  const unavailable = inScope.filter(({ status }) => status === "unavailable");
  const incompatible = inScope.filter(
    ({ status }) => status === "incompatible",
  ).length;
  return (
    <section className={styles.study}>
      {failed ? (
        <p role="alert">Não foi possível consultar a agenda.</p>
      ) : queue === undefined ? (
        <p role="status">Carregando agenda…</p>
      ) : study ? (
        <ReviewSession
          key={reviewPath(scope)}
          due={due}
          back={reviewPath(scope)}
        />
      ) : (
        <>
          <h1>Revisões</h1>
          {(scope.snapshotKey || scope.courseId || scope.lessonId) && (
            <p>
              <Link to="/revisoes">Ver toda a agenda</Link>
            </p>
          )}
          <p>
            {due.length}{" "}
            {due.length === 1 ? "cartão vencido" : "cartões vencidos"} ·{" "}
            {future.length} {future.length === 1 ? "futuro" : "futuros"}
          </p>
          {due.length > 0 && (
            <p>
              <Link to={reviewPath(scope, true)}>Começar revisão</Link>
            </p>
          )}
          <section className={styles.section}>
            <h2>Próximos vencimentos</h2>
            <ul>
              {futureGroups(future, now).map(({ label, count }) => (
                <li key={label}>
                  {label} · {count}
                </li>
              ))}
            </ul>
          </section>
          {suspended > 0 && (
            <p>
              {suspended}{" "}
              {suspended === 1 ? "cartão suspenso" : "cartões suspensos"} por
              remoção da biblioteca. As datas foram preservadas.
            </p>
          )}
          {incompatible > 0 && (
            <p>
              {incompatible} {incompatible === 1 ? "cartão" : "cartões"} com
              agendamento incompatível.
            </p>
          )}
          {unavailable.length > 0 && (
            <section className={styles.section}>
              <h2>Cartões indisponíveis nesta cópia</h2>
              <p>
                {unavailable.length}{" "}
                {unavailable.length === 1 ? "cartão" : "cartões"} com arquivos
                ausentes. Abra a aula para recuperar o conteúdo.
              </p>
              <ul>
                {unavailable.flatMap(({ state, reference }) =>
                  reference
                    ? [
                        <li key={JSON.stringify(cardKey(state))}>
                          <Link
                            to={flashcardsPath(
                              snapshotPath(reference),
                              state.courseId,
                              state.lessonId,
                            )}
                          >
                            {reference.title} · {state.flashcardId}
                          </Link>
                        </li>,
                      ]
                    : [],
                )}
              </ul>
            </section>
          )}
          <p>
            Cartões novos ficam nas aulas da{" "}
            <Link to="/biblioteca">biblioteca</Link>.
          </p>
        </>
      )}
    </section>
  );
}
