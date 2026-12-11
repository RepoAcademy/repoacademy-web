import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { StudyResult } from "../library/read-study";
import { lessonPath } from "../library/study-routes";
import styles from "../library/study.module.css";
import { reviewPath } from "./review-routes";
import { CardStudy } from "./CardStudy";
import { observeStudied } from "./review-store";

export function NewCards({
  model,
  base,
}: {
  model: Extract<StudyResult, { kind: "flashcards" }>;
  base: string;
}) {
  const snapshotKey = model.reference.snapshotKey,
    courseId = model.course.id,
    lessonId = model.lesson.id;
  const [studied, setStudied] = useState<Set<string>>();
  const [selected, setSelected] = useState<string>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const subscription = observeStudied(snapshotKey, courseId).subscribe({
      next: setStudied,
      error: () => setFailed(true),
    });
    return () => subscription.unsubscribe();
  }, [snapshotKey, courseId]);
  const first = model.cards.find((card) => studied && !studied.has(card.id));
  return (
    <section className={styles.study}>
      <p>
        <Link to={lessonPath(base, courseId, lessonId)}>
          Voltar à aula {model.lesson.title}
        </Link>
      </p>
      <h1>Cartões novos</h1>
      <p>
        <Link to={reviewPath({ snapshotKey, courseId, lessonId })}>
          Revisões desta aula
        </Link>
      </p>
      {failed && (
        <p role="alert">Não foi possível consultar os cartões estudados.</p>
      )}
      {selected ? (
        <CardStudy
          key={selected}
          context={{ snapshotKey, courseId, lessonId, flashcardId: selected }}
          onNext={() => setSelected(undefined)}
        />
      ) : first ? (
        <>
          <p>
            {model.cards.filter((card) => !studied?.has(card.id)).length}{" "}
            cartões novos nesta aula
          </p>
          <button
            className={styles.action}
            type="button"
            onClick={() => setSelected(first.id)}
          >
            Estudar cartões novos
          </button>
        </>
      ) : (
        studied && <p>Você já estudou os cartões desta aula.</p>
      )}
    </section>
  );
}
