import schemaValid from "@repoacademy/spec/dist/backup-validator.cjs";
import { answerMatches } from "../content/activity";
import { lessonReward, reviewReward } from "../gamification/xp-policy";
import type { LessonKey } from "../library/learning-contracts";
import { activityKey } from "../library/quiz-contracts";
import { cardKey } from "../review/review-contracts";
import type { FlashcardState } from "../review/review-contracts";
import { schedulerConfiguration } from "../review/scheduler";
import { BackupError, backupFormat, formatVersion } from "./backup-contract";
import type { Backup, BackupData } from "./backup-contract";

const key = (...parts: unknown[]) => JSON.stringify(parts);

export function referenceKeys(
  reference: BackupData["contentReferences"][number],
) {
  const parts = [
    reference.provider,
    reference.repositoryId,
    reference.contentId,
  ];
  return {
    contentKey: key(...parts),
    snapshotKey: key(...parts, reference.commitSha),
  };
}

function fail(category: string, message: string): never {
  throw new BackupError(`RABF-${category}`, message);
}

function unique<T>(rows: T[], identity: (row: T) => string, label: string) {
  const result = new Map<string, T>();
  for (const row of rows) {
    const id = identity(row);
    if (result.has(id)) fail("SEM-001", `Identidade duplicada em ${label}.`);
    result.set(id, row);
  }
  return result;
}

function matches(left: unknown, right: unknown): boolean {
  if (left === right) return true;
  if (!left || !right || typeof left !== "object" || typeof right !== "object")
    return false;
  if (Array.isArray(left) !== Array.isArray(right)) return false;
  const a = Object.entries(left).filter(([, value]) => value !== undefined);
  const b = Object.entries(right).filter(([, value]) => value !== undefined);
  return (
    a.length === b.length &&
    a.every(
      ([name, value]) =>
        Object.hasOwn(right, name) &&
        matches(value, (right as Record<string, unknown>)[name]),
    )
  );
}

function positionKey({
  snapshotKey,
  courseId,
}: {
  snapshotKey: string;
  courseId: string;
}) {
  return key(snapshotKey, courseId);
}

function lessonKey({ snapshotKey, courseId, lessonId }: LessonKey) {
  return key(snapshotKey, courseId, lessonId);
}

function validateLearning(data: BackupData, references: Set<string>) {
  const requireReference = (item: { snapshotKey: string }) => {
    if (!references.has(item.snapshotKey))
      fail("REF-001", "Há histórico sem referência de conteúdo.");
  };
  const entries = unique(
    data.libraryEntries,
    (item) => item.snapshotKey,
    "biblioteca",
  );
  if (entries.size !== references.size)
    fail("REF-001", "A biblioteca e as referências são inconsistentes.");
  for (const entry of entries.values()) {
    requireReference(entry);
    if ((entry.status === "removed") !== (entry.removedAt !== undefined))
      fail("SEM-002", "A situação de uma inclusão é inconsistente.");
  }

  const lessons = unique(data.lessonProgress, lessonKey, "progresso");
  for (const lesson of lessons.values()) {
    requireReference(lesson);
    if (
      lesson.lastAccessedAt < lesson.startedAt ||
      (lesson.status === "completed" &&
        (!("completedAt" in lesson) ||
          lesson.completedAt < lesson.startedAt)) ||
      (lesson.status === "in-progress" && "completedAt" in lesson)
    )
      fail("SEM-002", "Há progresso de aula inconsistente.");
  }
  for (const position of unique(
    data.studyPositions,
    positionKey,
    "posições",
  ).values()) {
    const progress = lessons.get(lessonKey(position));
    if (!progress || position.updatedAt > progress.lastAccessedAt)
      fail("REF-001", "Há posição de estudo sem progresso correspondente.");
  }

  const sessions = unique(
    data.quizSessions,
    (session) => session.sessionId,
    "sessões",
  );
  unique(
    data.quizSessions.filter((s) => s.status === "in-progress"),
    activityKey,
    "sessões abertas",
  );
  unique(data.questionAttempts, ({ attemptId }) => attemptId, "tentativas");
  const attemptsBySession = new Map<string, typeof data.questionAttempts>();
  for (const attempt of data.questionAttempts) {
    if (!sessions.has(attempt.sessionId))
      fail("REF-001", "Há tentativa sem sessão.");
    const attempts = attemptsBySession.get(attempt.sessionId) ?? [];
    attempts.push(attempt);
    attemptsBySession.set(attempt.sessionId, attempts);
  }
  for (const session of sessions.values()) {
    requireReference(session);
    const questions = unique(
      session.questions,
      ({ id }) => id,
      "questões da sessão",
    );
    const attempts = unique(
      attemptsBySession.get(session.sessionId) ?? [],
      ({ questionId }) => questionId,
      "respostas confirmadas",
    );
    if (
      !questions.has(session.currentQuestionId) ||
      session.updatedAt < session.startedAt ||
      (session.status === "completed" &&
        (session.completedAt !== session.updatedAt ||
          attempts.size !== questions.size)) ||
      (session.status !== "completed" && session.completedAt !== undefined) ||
      (session.status === "abandoned" &&
        session.abandonedAt !== session.updatedAt) ||
      (session.status !== "abandoned" && session.abandonedAt !== undefined) ||
      (session.status !== "in-progress" && session.draftAnswers.length > 0)
    )
      fail("SEM-002", "Há sessão de questionário inconsistente.");

    for (const draft of unique(
      session.draftAnswers,
      ({ questionId }) => questionId,
      "rascunhos",
    ).values()) {
      if (
        questions.get(draft.questionId)?.type !== draft.answer.type ||
        attempts.has(draft.questionId)
      )
        fail("SEM-002", "Há rascunho de resposta inconsistente.");
    }
    const hints = new Set(session.revealedHintQuestionIds);
    if (
      hints.size !== session.revealedHintQuestionIds.length ||
      [...hints].some((id) => !questions.has(id))
    )
      fail("SEM-002", "Há dica que não pertence à sessão.");
    for (const attempt of attempts.values()) {
      const question = questions.get(attempt.questionId);
      if (
        !question ||
        attempt.questionRevision !== question.revision ||
        attempt.questionType !== question.type ||
        attempt.correctAnswer.type !== question.type ||
        attempt.selectedAnswer.type !== question.type ||
        attempt.isCorrect !==
          answerMatches(attempt.selectedAnswer, attempt.correctAnswer) ||
        attempt.confirmedAt < session.startedAt ||
        attempt.confirmedAt > session.updatedAt ||
        attempt.hintUsed !== hints.has(attempt.questionId)
      )
        fail("SEM-002", "Há resposta confirmada incompatível com a sessão.");
    }
  }
  return lessons;
}

function validateReviews(data: BackupData, references: Set<string>) {
  const cards = unique(
    data.flashcardStates,
    (card) => key(...cardKey(card)),
    "cartões",
  );
  const logs = unique(data.reviewLogs, (log) => log.reviewId, "revisões");
  const configs = unique(
    data.schedulerConfigurations,
    (config) => config.schedulerConfigId,
    "agendadores",
  );
  for (const config of configs.values()) {
    if (
      Object.entries(schedulerConfiguration).some(
        ([name, value]) =>
          !matches(config[name as keyof typeof schedulerConfiguration], value),
      )
    )
      fail("SEM-003", "A configuração de repetição espaçada não é suportada.");
  }
  const chains = new Map<string, typeof data.reviewLogs>();
  for (const log of logs.values()) {
    if (!cards.has(log.flashcardStateKey))
      fail("REF-001", "Há revisão sem estado do cartão.");
    const history = chains.get(log.flashcardStateKey) ?? [];
    history.push(log);
    chains.set(log.flashcardStateKey, history);
  }
  for (const [stateKey, card] of cards) {
    if (
      !references.has(card.snapshotKey) ||
      !configs.has(card.schedulerConfigId)
    )
      fail("REF-001", "Há cartão sem referência ou configuração.");
    const history = chains.get(stateKey) ?? [];
    history.sort((a, b) => a.resultingRecordVersion - b.resultingRecordVersion);
    let prior: FlashcardState | null = null;
    for (const log of history) {
      const next = log.resultingState;
      const config = configs.get(log.schedulerConfigId);
      const expectedKind =
        next.schedulerState.state === 1
          ? "learning-step"
          : next.schedulerState.state === 2
            ? "regular"
            : "relearning-step";
      if (
        !config ||
        next.schedulerConfigId !== log.schedulerConfigId ||
        (prior &&
          (prior.schedulerConfigId !== next.schedulerConfigId ||
            prior.collectionPath !== next.collectionPath ||
            prior.lessonId !== next.lessonId ||
            prior.flashcardRevision !== next.flashcardRevision ||
            prior.dueAt > log.reviewedAt)) ||
        key(...cardKey(next)) !== stateKey ||
        next.flashcardRevision !== log.flashcardRevision ||
        next.recordVersion !== log.resultingRecordVersion ||
        next.recordVersion !== (prior?.recordVersion ?? 0) + 1 ||
        next.reviewCount !== next.recordVersion ||
        log.previousRecordVersion !== (prior?.recordVersion ?? null) ||
        !matches(log.previousState, prior) ||
        log.reviewCycleId !== prior?.reviewCycleId ||
        next.reviewCycleId !==
          (expectedKind === "regular" ? log.reviewId : undefined) ||
        next.scheduleKind !== expectedKind ||
        next.firstReviewedAt !== (prior?.firstReviewedAt ?? log.reviewedAt) ||
        next.lastReviewedAt !== log.reviewedAt ||
        next.dueAt <= log.reviewedAt ||
        next.schedulerState.cardId !== stateKey ||
        next.schedulerState.dueAt !== next.dueAt ||
        next.schedulerState.lastReviewAt !== next.lastReviewedAt ||
        next.schedulerState.scheduleStatus !==
          (expectedKind === "regular" ? "review" : "learning") ||
        next.schedulerState.reps !== next.reviewCount ||
        next.schedulerState.lapses > next.reviewCount
      )
        fail(
          "SEM-003",
          "O histórico de agendamento de um cartão é inconsistente.",
        );
      prior = next;
    }
    if (!matches(card, prior))
      fail("SEM-003", "A agenda do cartão difere da última avaliação.");
  }
  return logs;
}

function resolveRewards(
  data: BackupData,
  references: Map<string, BackupData["contentReferences"][number]>,
  lessons: ReturnType<typeof validateLearning>,
  logs: ReturnType<typeof validateReviews>,
) {
  const assignedFlows = new Map<string, string>();
  const rewards = data.xpEvents.map((event) => {
    const { source } = event;
    const lesson =
      source.type === "lesson-completion"
        ? lessons.get(lessonKey(source))
        : undefined;
    const log =
      source.type === "flashcard-review"
        ? logs.get(source.reviewId)
        : undefined;
    const snapshot =
      source.type === "lesson-completion"
        ? source.snapshotKey
        : log?.resultingState.snapshotKey;
    const reference = snapshot ? references.get(snapshot) : undefined;
    if (!reference || (!lesson && !log))
      fail("REF-001", "Há recompensa sem origem de aprendizagem.");
    const reward =
      source.type === "lesson-completion"
        ? lesson?.status === "completed" && "completedAt" in lesson
          ? lessonReward(reference, lesson, lesson.completedAt)
          : undefined
        : log
          ? reviewReward(
              reference,
              log.previousState ?? undefined,
              log.flashcardStateKey,
              log.reviewId,
              log.reviewedAt,
            )
          : undefined;
    if (
      !reward ||
      !matches(reward.source, source) ||
      reward.eventType !== event.eventType ||
      reward.amount !== event.amount ||
      reward.occurredAt !== event.occurredAt ||
      reward.policyVersion !== event.policyVersion
    )
      fail(
        "SEM-004",
        "Há recompensa incompatível com a política ou com a atividade.",
      );
    if ("flashcardKey" in reward) {
      const selected = assignedFlows.get(reward.flashcardKey);
      if (selected && selected !== reward.source.flashcardStateKey)
        fail("SEM-004", "Um cartão recebeu XP em mais de um fluxo.");
      assignedFlows.set(reward.flashcardKey, reward.source.flashcardStateKey);
    }
    return reward;
  });
  unique(rewards, (event) => event.rewardKey, "recompensas");
  return rewards;
}

export function validateBackup(value: unknown) {
  if (
    value &&
    typeof value === "object" &&
    "format" in value &&
    value.format !== backupFormat
  )
    fail("VER-001", "Este arquivo não é um backup RABF do RepoAcademy.");
  if (
    value &&
    typeof value === "object" &&
    "formatVersion" in value &&
    value.formatVersion !== formatVersion
  )
    fail("VER-002", "A versão deste backup não é compatível.");
  if (!schemaValid(value))
    fail("STR-002", "O backup contém campos ausentes ou incompatíveis.");
  const backup = value as Backup;
  const { data } = backup;
  const references = unique(
    data.contentReferences,
    (reference) => referenceKeys(reference).snapshotKey,
    "referências",
  );
  unique(
    data.contentReferences,
    (reference) =>
      key(referenceKeys(reference).contentKey, reference.contentVersion),
    "versões de conteúdo",
  );
  for (const ref of references.values()) {
    if (
      !Number.isSafeInteger(Number(ref.repositoryId)) ||
      ref.schemaVersion !== "1.0.0"
    )
      fail("VER-002", "Uma referência de conteúdo não é compatível.");
  }
  const snapshots = new Set(references.keys());
  const lessons = validateLearning(data, snapshots);
  const logs = validateReviews(data, snapshots);
  const rewards = resolveRewards(data, references, lessons, logs);
  return { backup, rewards };
}
