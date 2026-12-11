import { useEffect, useRef, useState } from "react";
import { ContentError } from "../content/contracts";
import { TheoryLesson } from "../content/TheoryLesson";
import styles from "../library/study.module.css";
import type { FlashcardKey } from "./review-contracts";
import { prepareCard, saveReview } from "./review-store";
import type { ReviewRating } from "./scheduler";

const buttons: { rating: ReviewRating; label: string }[] = [
  { rating: "again", label: "Errei" },
  { rating: "hard", label: "Difícil" },
  { rating: "good", label: "Bom" },
  { rating: "easy", label: "Fácil" },
];

export function CardStudy({
  context,
  onNext,
  onSaved,
  mode = "new",
}: {
  context: FlashcardKey;
  onNext: () => void;
  onSaved?: () => void;
  mode?: "new" | "due";
}) {
  const { snapshotKey, courseId, lessonId, flashcardId } = context;
  const [prepared, setPrepared] =
    useState<Awaited<ReturnType<typeof prepareCard>>>();
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<{ dueAt: number; xp: number }>();
  const pending = useRef<{ id: string; rating: ReviewRating } | undefined>(
    undefined,
  );
  const busy = useRef(false);
  const answerHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let live = true;
    void prepareCard({ snapshotKey, courseId, lessonId, flashcardId })
      .then((value) => {
        if (live) setPrepared(value);
      })
      .catch((error) => {
        if (live)
          setError(
            error instanceof ContentError
              ? error.message
              : "Não foi possível carregar o cartão.",
          );
      });
    return () => {
      live = false;
    };
  }, [snapshotKey, courseId, lessonId, flashcardId]);
  useEffect(() => {
    if (revealed) answerHeading.current?.focus();
  }, [revealed]);

  async function review(rating: ReviewRating) {
    if (!prepared || !revealed || busy.current || saved !== undefined) return;
    const operation =
      pending.current?.rating === rating
        ? pending.current
        : { id: crypto.randomUUID(), rating };
    pending.current = operation;
    busy.current = true;
    setSaving(true);
    setError("");
    try {
      const { state, xp } = await saveReview(
        prepared,
        operation.id,
        rating,
        Date.now(),
        mode,
      );
      setSaved({ dueAt: state.dueAt, xp });
      onSaved?.();
    } catch (error) {
      setError(
        error instanceof ContentError
          ? error.message
          : "A avaliação não foi salva. Tente novamente.",
      );
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  return (
    <section className={styles.section}>
      {error && <p role="alert">{error}</p>}
      {!prepared && !error && <p role="status">Carregando cartão…</p>}
      {prepared && (
        <>
          <h2>Frente</h2>
          <TheoryLesson markdown={prepared.card.front} />
          {revealed ? (
            <>
              <h2 ref={answerHeading} tabIndex={-1}>
                Verso
              </h2>
              <TheoryLesson markdown={prepared.card.back} />
              {saved !== undefined ? (
                <>
                  <p role="status">
                    Avaliação salva. Próxima revisão:{" "}
                    {new Date(saved.dueAt).toLocaleString("pt-BR")}.
                    {saved.xp > 0 && ` +${saved.xp} XP`}
                  </p>
                  <button
                    className={styles.action}
                    type="button"
                    onClick={onNext}
                  >
                    Próximo cartão
                  </button>
                </>
              ) : (
                <fieldset disabled={saving}>
                  <legend>Como foi sua resposta?</legend>
                  <p>Use Errei se não lembrou ou respondeu incorretamente.</p>
                  <div className={styles.sequence}>
                    {buttons.map(({ label, rating }) => (
                      <button
                        key={rating}
                        className={styles.action}
                        type="button"
                        onClick={() => void review(rating)}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>
              )}
            </>
          ) : (
            <button
              className={styles.action}
              type="button"
              onClick={() => setRevealed(true)}
            >
              Revelar verso
            </button>
          )}
        </>
      )}
      {!prepared && error && (
        <button type="button" onClick={onNext}>
          Pular cartão
        </button>
      )}
    </section>
  );
}
