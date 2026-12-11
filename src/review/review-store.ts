import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import {
  bumpDataRevision,
  db,
  generationKey,
} from "../library/library-database";
import { localStudy } from "../library/study-cache";
import { cardKey } from "./review-contracts";
import type { FlashcardKey, FlashcardState } from "./review-contracts";
import { loadScheduler, schedulerConfiguration } from "./scheduler";
import type { ReviewRating } from "./scheduler";

function changed(
  message = "O cartão mudou. Abra-o novamente antes de avaliar.",
) {
  return new ContentError("REVIEW-STATE", message);
}

export function prepareCard(context: FlashcardKey) {
  return db.transaction(
    "r",
    [
      db.contentReferences,
      db.libraryEntries,
      db.systemMetadata,
      db.manifestCache,
      db.resourceCache,
      db.flashcardStates,
    ],
    async () => {
      const { snapshotKey, courseId, lessonId, flashcardId } = context;
      const [reference, entry, generation, previous] = await Promise.all([
        db.contentReferences.get(snapshotKey),
        db.libraryEntries.get(snapshotKey),
        db.systemMetadata.get(generationKey),
        db.flashcardStates.get(cardKey(context)),
      ]);
      if (
        !reference ||
        entry?.status !== "active" ||
        typeof generation?.value !== "string"
      ) {
        throw changed("O conteúdo precisa estar ativo na biblioteca.");
      }
      const result = await localStudy(
        reference,
        { kind: "flashcards", courseId, lessonId },
        { resources: new Map() },
      );
      const card =
        result.kind === "flashcards" &&
        result.cards.find((item) => item.id === flashcardId);
      if (!card || result.kind !== "flashcards")
        throw changed("O cartão não está disponível nesta revisão.");
      return {
        context,
        reference,
        card,
        collectionPath: result.path,
        previous,
        entryVersion: entry.recordVersion,
        generation: generation.value,
      };
    },
  );
}

type Prepared = Awaited<ReturnType<typeof prepareCard>>;

export async function saveNewReview(
  prepared: Prepared,
  reviewId: string,
  rating: ReviewRating,
  now: number,
) {
  const schedule = await loadScheduler();
  const { context, card, collectionPath, generation, entryVersion } = prepared;
  const key = cardKey(context);
  const stateKey = JSON.stringify(key);
  const configId = schedulerConfiguration.schedulerConfigId;
  return db.transaction(
    "rw",
    [
      db.libraryEntries,
      db.systemMetadata,
      db.flashcardStates,
      db.reviewLogs,
      db.schedulerConfigurations,
    ],
    async () => {
      const [entry, currentGeneration, existing, current, config] =
        await Promise.all([
          db.libraryEntries.get(context.snapshotKey),
          db.systemMetadata.get(generationKey),
          db.reviewLogs.get(reviewId),
          db.flashcardStates.get(key),
          db.schedulerConfigurations.get(configId),
        ]);
      if (
        entry?.status !== "active" ||
        entry.recordVersion !== entryVersion ||
        currentGeneration?.value !== generation
      )
        throw changed();
      if (existing) {
        if (
          existing.flashcardStateKey !== stateKey ||
          existing.flashcardRevision !== card.revision ||
          existing.rating !== rating ||
          existing.previousRecordVersion !== null
        )
          throw changed();
        return { state: existing.resultingState };
      }
      if (prepared.previous || current)
        throw changed("O cartão já foi estudado. Consulte a fila de revisões.");
      if (
        config &&
        Object.entries(schedulerConfiguration).some(
          ([key, value]) =>
            JSON.stringify(
              config[key as keyof typeof schedulerConfiguration],
            ) !== JSON.stringify(value),
        )
      ) {
        throw changed(
          "A configuração de agendamento deste dispositivo é incompatível.",
        );
      }
      const calculated = schedule(stateKey, undefined, rating, now);
      const state: FlashcardState = {
        ...context,
        collectionPath,
        flashcardRevision: card.revision,
        schedulerConfigId: configId,
        scheduleKind: calculated.kind,
        dueAt: calculated.state.dueAt,
        lastReviewedAt: now,
        firstReviewedAt: now,
        reviewCount: 1,
        reviewCycleId: calculated.kind === "regular" ? reviewId : undefined,
        schedulerState: calculated.state,
        recordVersion: 1,
      };
      if (!config)
        await db.schedulerConfigurations.add({
          ...schedulerConfiguration,
          createdAt: now,
        });
      await db.flashcardStates.add(state);
      await db.reviewLogs.add({
        reviewId,
        flashcardStateKey: stateKey,
        flashcardRevision: card.revision,
        schedulerConfigId: configId,
        rating,
        reviewedAt: now,
        previousState: null,
        resultingState: state,
        previousRecordVersion: null,
        resultingRecordVersion: 1,
      });
      await bumpDataRevision();
      return { state };
    },
  );
}

export function observeStudied(snapshotKey: string, courseId: string) {
  return liveQuery(async () => {
    const keys = await db.flashcardStates
      .where("[snapshotKey+courseId]")
      .equals([snapshotKey, courseId])
      .primaryKeys();
    return new Set(keys.map(([, , id]) => id));
  });
}
