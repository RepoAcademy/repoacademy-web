import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Answer, Question } from "../content/activity";
import { answerMatches } from "../content/activity";
import { ContentError } from "../content/contracts";
import { TheoryLesson } from "../content/TheoryLesson";
import {
  applyQuizAction,
  observeQuiz,
  prepareQuiz,
  startQuiz,
} from "./quiz-store";
import type { QuestionAttempt, QuizSession } from "./quiz-contracts";
import type { LibraryReference } from "./contracts";
import { activityPath, quizPath, snapshotPath } from "./study-routes";
import styles from "./study.module.css";

type QuizModel = {
  session: QuizSession;
  attempts: QuestionAttempt[];
  reference?: LibraryReference;
};
type Prepared = Awaited<ReturnType<typeof prepareQuiz>>;
type Action = Parameters<typeof applyQuizAction>[3];

function Choices({
  question,
  selected,
  disabled,
  choose,
}: {
  question: Question;
  selected?: Answer;
  disabled: boolean;
  choose: (choice: Answer) => void;
}) {
  const choices =
    question.type === "true-false"
      ? [true, false].map((value) => ({
          id: String(value),
          answer: { type: "true-false" as const, value },
          label: value ? "Verdadeiro" : "Falso",
        }))
      : question.options.map((option) => ({
          id: option.id,
          answer: { type: "multiple-choice" as const, optionId: option.id },
          label: option.text,
          markdown: option.text,
        }));
  return (
    <fieldset disabled={disabled}>
      <legend>Escolha uma resposta</legend>
      {choices.map((choice) => (
        <div key={choice.id} className={styles.quizChoice}>
          <input
            type="radio"
            name="answer"
            id={`answer-${choice.id}`}
            aria-labelledby={`option-${choice.id}`}
            checked={Boolean(
              selected && answerMatches(selected, choice.answer),
            )}
            onChange={() => choose(choice.answer)}
          />
          <div id={`option-${choice.id}`}>
            {"markdown" in choice && choice.markdown ? (
              <TheoryLesson markdown={choice.markdown} />
            ) : (
              <label htmlFor={`answer-${choice.id}`}>{choice.label}</label>
            )}
          </div>
        </div>
      ))}
    </fieldset>
  );
}

function AnswerText({
  answer,
  question,
}: {
  answer: Answer;
  question?: Question;
}) {
  if (answer.type === "true-false")
    return <p>{answer.value ? "Verdadeiro" : "Falso"}</p>;
  const option =
    question?.type === "multiple-choice" &&
    question.options.find((item) => item.id === answer.optionId);
  return option ? (
    <TheoryLesson markdown={option.text} />
  ) : (
    <p>{answer.optionId}</p>
  );
}

function Feedback({
  attempt,
  question,
}: {
  attempt: QuestionAttempt;
  question?: Question;
}) {
  return (
    <section className={styles.feedback}>
      <p role="status">
        {attempt.isCorrect ? "Resposta correta." : "Resposta incorreta."}
      </p>
      <h3>Sua resposta</h3>
      <AnswerText answer={attempt.selectedAnswer} question={question} />
      <h3>Gabarito</h3>
      <AnswerText answer={attempt.correctAnswer} question={question} />
      {question?.explanation && (
        <TheoryLesson markdown={question.explanation} />
      )}
    </section>
  );
}

function QuizView({
  sessionId,
  resultPage,
}: {
  sessionId: string;
  resultPage: boolean;
}) {
  const [model, setModel] = useState<QuizModel | null>();
  const [prepared, setPrepared] = useState<Prepared | null>();
  const [error, setError] = useState("");
  const [working, setWorking] = useState(false);
  const [unsaved, setUnsaved] = useState<{
    questionId: string;
    answer: Answer;
  }>();
  const [abandoning, setAbandoning] = useState(false);
  const busy = useRef(false);
  const questionHeading = useRef<HTMLHeadingElement>(null);
  const navigate = useNavigate();
  useEffect(() => {
    const subscription = observeQuiz(sessionId).subscribe({
      next: (value) => setModel(value ?? null),
      error: () => {
        setError("Não foi possível consultar o questionário.");
        setModel(null);
      },
    });
    return () => subscription.unsubscribe();
  }, [sessionId]);
  const snapshotKey = model?.session.snapshotKey,
    courseId = model?.session.courseId,
    lessonId = model?.session.lessonId,
    activityId = model?.session.activityId;
  useEffect(() => {
    if (!snapshotKey || !courseId || !lessonId || !activityId) return;
    let active = true;
    void prepareQuiz({ snapshotKey, courseId, lessonId, activityId })
      .then((value) => {
        if (active) setPrepared(value);
      })
      .catch(() => {
        if (active) setPrepared(null);
      });
    return () => {
      active = false;
    };
  }, [snapshotKey, courseId, lessonId, activityId]);

  const current = model?.session.currentQuestionId;
  useEffect(() => {
    questionHeading.current?.focus();
  }, [current, resultPage, prepared]);

  if (model === undefined) return <p role="status">Carregando questionário…</p>;
  if (!model)
    return (
      <p role="alert">
        {error || "Questionário não encontrado neste navegador."}
      </p>
    );
  const { session, attempts, reference } = model;
  const back = reference
    ? activityPath(
        snapshotPath(reference),
        session.courseId,
        session.lessonId,
        session.activityId,
      )
    : "/biblioteca";
  const result = quizPath(sessionId) + "/resultado";
  const questionAt = (id: string) => {
    const pinned = session.questions.find((q) => q.id === id);
    return prepared?.activity.questions.find(
      (q) =>
        q.id === id &&
        q.type === pinned?.type &&
        q.revision === pinned.revision,
    );
  };
  const question = questionAt(session.currentQuestionId);
  const attemptsByQuestion = new Map(
    attempts.map((attempt) => [attempt.questionId, attempt]),
  );
  const marked = attemptsByQuestion.get(session.currentQuestionId);
  const total = session.questions.length;
  const correct = attempts.filter((attempt) => attempt.isCorrect).length;
  const currentIndex = session.questions.findIndex(
    (item) => item.id === session.currentQuestionId,
  );
  const title = prepared?.activity.title ?? session.activityId;

  async function perform(action: Action) {
    if (busy.current || !prepared) return;
    busy.current = true;
    setWorking(true);
    setError("");
    if (action.kind === "draft") {
      setUnsaved({ questionId: action.questionId, answer: action.answer });
    }
    try {
      await applyQuizAction(prepared, session.recordVersion, sessionId, action);
      setUnsaved(undefined);
      if (action.kind === "abandon" || action.kind === "finish")
        await navigate(result);
    } catch (error) {
      setError(
        error instanceof ContentError
          ? error.message
          : "A alteração não foi salva. Tente novamente.",
      );
      if (action.kind === "draft")
        setUnsaved({ questionId: action.questionId, answer: action.answer });
    } finally {
      busy.current = false;
      setWorking(false);
    }
  }

  async function repeat() {
    if (busy.current) return;
    busy.current = true;
    setWorking(true);
    try {
      const { snapshotKey, courseId, lessonId, activityId } = session;
      await navigate(
        quizPath(
          await startQuiz({ snapshotKey, courseId, lessonId, activityId }),
        ),
      );
    } catch {
      setError(
        "Não foi possível repetir a atividade. Volte à aula e tente novamente.",
      );
    } finally {
      busy.current = false;
      setWorking(false);
    }
  }

  if (session.status !== "in-progress" || resultPage)
    return (
      <section className={styles.study}>
        <p>
          <Link to={back}>Voltar à atividade</Link>
        </p>
        <h1>{title}</h1>
        {error && <p role="alert">{error}</p>}
        <h2>
          {session.status === "abandoned"
            ? "Sessão abandonada"
            : session.status === "completed"
              ? "Resultado do questionário"
              : "Sessão em andamento"}
        </h2>
        <p>
          {attempts.length} de {total} confirmadas · {correct} corretas ·{" "}
          {attempts.length - correct} incorretas · {total - attempts.length} não
          confirmadas
        </p>
        <p>
          {attempts.length > 0
            ? `Aproveitamento: ${Math.round((correct * 100) / attempts.length)}%`
            : "Aproveitamento indisponível até a primeira confirmação."}
        </p>
        {prepared === null && (
          <p>
            O conteúdo original está indisponível. As respostas registradas
            continuam acessíveis.
          </p>
        )}
        <ol>
          {session.questions.map((item) => {
            const attempt = attemptsByQuestion.get(item.id);
            const definition = questionAt(item.id);
            return (
              <li key={item.id}>
                {attempt ? (
                  <details>
                    <summary>
                      {attempt.isCorrect ? "Correta" : "Incorreta"} · {item.id}
                    </summary>
                    {definition && (
                      <TheoryLesson markdown={definition.statement} />
                    )}
                    <Feedback attempt={attempt} question={definition} />
                  </details>
                ) : (
                  "Não confirmada"
                )}
              </li>
            );
          })}
        </ol>
        {session.status === "in-progress" ? (
          <Link to={quizPath(sessionId)}>Retomar questionário</Link>
        ) : (
          prepared && (
            <button
              className={styles.action}
              type="button"
              disabled={working}
              onClick={() => void repeat()}
            >
              Refazer questionário
            </button>
          )
        )}
      </section>
    );

  const drafts = new Map(
    session.draftAnswers.map(({ questionId, answer }) => [questionId, answer]),
  );
  const draft =
    question &&
    (unsaved?.questionId === question.id
      ? unsaved.answer
      : drafts.get(question.id));
  const revealed =
    question && session.revealedHintQuestionIds.includes(question.id);
  const move = (questionId: string) => {
    void perform({ kind: "move", questionId });
  };
  return (
    <section className={styles.study}>
      <p>
        <Link to={back}>Voltar à atividade</Link>
      </p>
      <h1>{title}</h1>
      <p>
        {attempts.length} de {total} questões confirmadas
      </p>
      {error && <p role="alert">{error}</p>}
      {prepared === null && (
        <p role="alert">
          A revisão da atividade está indisponível. Volte à atividade para
          tentar recuperar os arquivos.
        </p>
      )}
      {prepared === undefined && <p role="status">Carregando questões…</p>}
      {question && (
        <>
          <h2 tabIndex={-1} ref={questionHeading}>
            Questão {currentIndex + 1} de {total}
          </h2>
          <TheoryLesson markdown={question.statement} />
          {!marked &&
            question.hint &&
            (revealed ? (
              <TheoryLesson markdown={question.hint} />
            ) : (
              <button
                type="button"
                disabled={working}
                onClick={() =>
                  void perform({ kind: "hint", questionId: question.id })
                }
              >
                Mostrar dica
              </button>
            ))}
          {marked ? (
            <Feedback attempt={marked} question={question} />
          ) : (
            <>
              <Choices
                question={question}
                selected={draft}
                disabled={working}
                choose={(answer) =>
                  void perform({
                    kind: "draft",
                    questionId: question.id,
                    answer,
                  })
                }
              />
              {unsaved && draft && (
                <button
                  type="button"
                  disabled={working}
                  onClick={() =>
                    void perform({
                      kind: "draft",
                      questionId: question.id,
                      answer: draft,
                    })
                  }
                >
                  Salvar rascunho novamente
                </button>
              )}
              <p>
                <button
                  type="button"
                  className={styles.action}
                  disabled={working || !draft}
                  onClick={() => {
                    if (draft)
                      void perform({
                        kind: "confirm",
                        questionId: question.id,
                        answer: draft,
                      });
                  }}
                >
                  Confirmar resposta
                </button>
              </p>
            </>
          )}
          <nav className={styles.sequence} aria-label="Navegação das questões">
            {session.questions[currentIndex - 1] && (
              <button
                type="button"
                disabled={working || Boolean(unsaved)}
                onClick={() => move(session.questions[currentIndex - 1]!.id)}
              >
                Questão anterior
              </button>
            )}
            {session.questions[currentIndex + 1] && (
              <button
                type="button"
                disabled={working || Boolean(unsaved)}
                onClick={() => move(session.questions[currentIndex + 1]!.id)}
              >
                Próxima questão
              </button>
            )}
          </nav>
          <details className={styles.section}>
            <summary>Mapa das questões</summary>
            <ol>
              {session.questions.map((item, index) => {
                const attempt = attemptsByQuestion.get(item.id);
                const label = attempt
                  ? attempt.isCorrect
                    ? "correta"
                    : "incorreta"
                  : drafts.has(item.id)
                    ? "com rascunho"
                    : "pendente";
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={item.id === current ? "step" : undefined}
                      disabled={working || Boolean(unsaved)}
                      onClick={() => move(item.id)}
                    >
                      Questão {index + 1} · {label}
                    </button>
                  </li>
                );
              })}
            </ol>
          </details>
          {currentIndex === total - 1 && attempts.length < total && (
            <p>
              Pendentes:{" "}
              {session.questions
                .flatMap((item, index) =>
                  attemptsByQuestion.has(item.id) ? [] : [index + 1],
                )
                .join(", ")}
              .
            </p>
          )}
          <div className={styles.sequence}>
            <button
              type="button"
              className={styles.action}
              disabled={working || attempts.length !== total}
              onClick={() => void perform({ kind: "finish" })}
            >
              Finalizar questionário
            </button>
            <button
              type="button"
              disabled={working}
              onClick={() => setAbandoning(true)}
            >
              Abandonar questionário
            </button>
          </div>
          {abandoning && (
            <div className={styles.section}>
              <p>
                Abandonar descarta os rascunhos e preserva as respostas
                confirmadas. Deseja continuar?
              </p>
              <button
                type="button"
                disabled={working}
                onClick={() => void perform({ kind: "abandon" })}
              >
                Confirmar abandono
              </button>{" "}
              <button
                type="button"
                disabled={working}
                onClick={() => setAbandoning(false)}
              >
                Continuar questionário
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default function QuizPage({
  resultPage = false,
}: {
  resultPage?: boolean;
}) {
  const { sessionId } = useParams();
  if (
    !sessionId ||
    !/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(
      sessionId,
    )
  ) {
    return <p role="alert">Endereço de questionário inválido.</p>;
  }
  return (
    <QuizView key={sessionId} sessionId={sessionId} resultPage={resultPage} />
  );
}
