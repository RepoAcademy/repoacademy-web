import { liveQuery } from "dexie";
import { ContentError } from "../content/contracts";
import {
  bumpDataRevision,
  db,
  generationKey,
  validatorVersion,
} from "../library/library-database";
import { localStudy } from "../library/study-cache";
import { cardKey } from "./review-contracts";
import type {
  FlashcardKey,
  FlashcardState,
  ReviewReward,
} from "./review-contracts";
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

export async function saveReview(
  prepared: Prepared,
  reviewId: string,
  rating: ReviewRating,
  now: number,
  mode: "new" | "due",
) {
  const schedule = await loadScheduler();
  const {
    context,
    card,
    collectionPath,
    generation,
    entryVersion,
    previous,
    reference,
  } = prepared;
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
      db.xpEvents,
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
          existing.previousRecordVersion !== (previous?.recordVersion ?? null)
        )
          throw changed();
        const rewardKey =
          existing.reviewCycleId &&
          JSON.stringify([
            "scheduled-review-completed",
            stateKey,
            existing.reviewCycleId,
          ]);
        const reward = rewardKey ? await db.xpEvents.get(rewardKey) : undefined;
        const xp =
          reward?.source.type === "flashcard-review" &&
          reward.source.reviewId === reviewId
            ? reward.amount
            : 0;
        return { state: existing.resultingState, xp };
      }
      if (
        current?.recordVersion !== previous?.recordVersion ||
        current?.reviewCycleId !== previous?.reviewCycleId
      )
        throw changed();
      if (mode === "new" && current)
        throw changed("O cartão já foi estudado. Consulte a fila de revisões.");
      if (mode === "due" && (!current || current.dueAt > now))
        throw changed("O cartão ainda não está vencido.");
      if (
        current &&
        (current.flashcardRevision !== card.revision ||
          current.lessonId !== context.lessonId ||
          current.collectionPath !== collectionPath ||
          !isCompatibleCard(current) ||
          !config)
      ) {
        throw changed(
          "O estado salvo do cartão é incompatível com esta revisão.",
        );
      }
      if (
        config &&
        Object.entries(schedulerConfiguration).some(
          ([field, value]) =>
            JSON.stringify(
              config[field as keyof typeof schedulerConfiguration],
            ) !== JSON.stringify(value),
        )
      ) {
        throw changed(
          "A configuração de agendamento deste dispositivo é incompatível.",
        );
      }

      const calculated = schedule(
        stateKey,
        current?.schedulerState,
        rating,
        now,
      );
      const recordVersion = (current?.recordVersion ?? 0) + 1;
      const state: FlashcardState = {
        ...context,
        collectionPath,
        flashcardRevision: card.revision,
        schedulerConfigId: configId,
        scheduleKind: calculated.kind,
        dueAt: calculated.state.dueAt,
        lastReviewedAt: now,
        firstReviewedAt: current?.firstReviewedAt ?? now,
        reviewCount: (current?.reviewCount ?? 0) + 1,
        reviewCycleId: calculated.kind === "regular" ? reviewId : undefined,
        schedulerState: calculated.state,
        recordVersion,
      };
      if (!config)
        await db.schedulerConfigurations.add({
          ...schedulerConfiguration,
          createdAt: now,
        });
      await db.flashcardStates.put(state);
      const consumed =
        current?.scheduleKind === "regular" ? current.reviewCycleId : undefined;
      await db.reviewLogs.add({
        reviewId,
        flashcardStateKey: stateKey,
        flashcardRevision: card.revision,
        schedulerConfigId: configId,
        rating,
        reviewedAt: now,
        previousState: current ?? null,
        resultingState: state,
        previousRecordVersion: current?.recordVersion ?? null,
        resultingRecordVersion: recordVersion,
        reviewCycleId: consumed,
      });
      let xp = 0;
      if (mode === "due" && consumed) {
        const flashcardKey = JSON.stringify([
          reference.provider,
          reference.repositoryId,
          reference.contentId,
          context.courseId,
          context.flashcardId,
        ]);
        const rewardKey = JSON.stringify([
          "scheduled-review-completed",
          stateKey,
          consumed,
        ]);
        const assigned = await db.xpEvents
          .where("flashcardKey")
          .equals(flashcardKey)
          .first();
        if (
          (!assigned ||
            (assigned.source.type === "flashcard-review" &&
              assigned.source.flashcardStateKey === stateKey)) &&
          !(await db.xpEvents.get(rewardKey))
        ) {
          const reward: ReviewReward = {
            rewardKey,
            eventType: "scheduled-review-completed",
            amount: 5,
            occurredAt: now,
            policyVersion: "1.0.0",
            flashcardKey,
            source: {
              type: "flashcard-review",
              flashcardKey,
              flashcardStateKey: stateKey,
              reviewId,
              reviewCycleId: consumed,
            },
          };
          await db.xpEvents.add(reward);
          xp = reward.amount;
        }
      }
      await bumpDataRevision();
      return { state, xp };
    },
  );
}

function isCompatibleCard(state: FlashcardState) {
  return (
    state.schedulerConfigId === schedulerConfiguration.schedulerConfigId &&
    state.schedulerState?.formatVersion ===
      schedulerConfiguration.stateFormatVersion &&
    state.dueAt === state.schedulerState.dueAt &&
    state.lastReviewedAt === state.schedulerState.lastReviewAt
  );
}

export function observeReviewQueue() {
  return liveQuery(() =>
    db.transaction(
      "r",
      [
        db.flashcardStates,
        db.libraryEntries,
        db.contentReferences,
        db.manifestCache,
        db.resourceCache,
        db.schedulerConfigurations,
      ],
      async () => {
        const states = await db.flashcardStates.orderBy("dueAt").toArray();
        const snapshots = [
          ...new Set(states.map((state) => state.snapshotKey)),
        ];
        const [entries, references, config] = await Promise.all([
          db.libraryEntries.bulkGet(snapshots),
          db.contentReferences.bulkGet(snapshots),
          db.schedulerConfigurations.get(
            schedulerConfiguration.schedulerConfigId,
          ),
        ]);
        const includes = new Map(
          snapshots.map((key, index) => [
            key,
            { entry: entries[index], reference: references[index] },
          ]),
        );
        const checked = new Map<string, boolean>();
        const queue = [];
        for (const state of states) {
          const linked = includes.get(state.snapshotKey);
          let status:
            "available" | "suspended" | "unavailable" | "incompatible" =
            "available";
          if (linked?.entry?.status !== "active") status = "suspended";
          else if (!isCompatibleCard(state) || !config) status = "incompatible";
          else {
            const cacheKey = JSON.stringify([
              state.snapshotKey,
              state.collectionPath,
            ]);
            let present = checked.get(cacheKey);
            if (present === undefined) {
              const [manifest, collection] = await Promise.all([
                db.manifestCache.get(state.snapshotKey),
                db.resourceCache.get([state.snapshotKey, state.collectionPath]),
              ]);
              present =
                manifest?.validatorVersion === validatorVersion &&
                collection?.validatorVersion === validatorVersion &&
                collection.resourceType === "json";
              checked.set(cacheKey, present);
            }
            if (!present) status = "unavailable";
          }
          queue.push({ state, status, reference: linked?.reference });
        }
        return queue;
      },
    ),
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
