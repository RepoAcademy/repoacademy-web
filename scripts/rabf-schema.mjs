// Closed JSON Schema for the logical RABF envelope. Physical indexes stay local.
const text = (maxLength) => ({ type: "string", minLength: 1, maxLength });
const pattern = (regex, maxLength) => ({ ...text(maxLength), pattern: regex });
const integer = (minimum = 0, maximum = Number.MAX_SAFE_INTEGER) => ({
  type: "integer",
  minimum,
  maximum,
});
const numeric = (minimum, maximum) => ({ type: "number", minimum, maximum });
const array = (items, maxItems) => ({
  type: "array",
  items,
  ...(maxItems === undefined ? {} : { maxItems }),
});
const object = (properties, optional = []) => ({
  type: "object",
  properties,
  required: Object.keys(properties).filter((key) => !optional.includes(key)),
  additionalProperties: false,
});
const oneOf = (...schemas) => ({ oneOf: schemas });
const value = (constant) => ({ const: constant });
const choice = (...values) => ({ enum: values });
const nullable = (item) => oneOf(item, value(null));
const common = (name) => ({
  $ref: `https://github.com/RepoAcademy/repoacademy-spec/raw/refs/heads/main/schemas/v1.0.0/common.schema.json#/$defs/${name}`,
});
const id = common("Identifier");
const version = common("SemanticVersion");
const applicationVersion = pattern(
  "^(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)(?:-[0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*)?(?:\\+[0-9A-Za-z-]+(?:\\.[0-9A-Za-z-]+)*)?$(?![\\s\\S])",
  128,
);
const timestamp = integer(0, 8_640_000_000_000_000);
const positive = integer(1);
const flag = { type: "boolean" };
const uuid = pattern(
  "^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$(?![\\s\\S])",
  36,
);
const snapshotKey = text(160);
const compoundKey = text(600);
const lessonKey = { snapshotKey, courseId: id, lessonId: id };
const questionType = choice("multiple-choice", "true-false");
const answer = oneOf(
  object({ type: value("multiple-choice"), optionId: id }),
  object({ type: value("true-false"), value: flag }),
);
const scheduleKind = choice("learning-step", "relearning-step", "regular");
const fsrsState = object({
  formatVersion: value(1),
  cardId: compoundKey,
  dueAt: timestamp,
  lastReviewAt: timestamp,
  state: choice(1, 2, 3),
  scheduleStatus: choice("learning", "review"),
  stability: numeric(0, 36500),
  difficulty: numeric(1, 10),
  scheduledDays: integer(0, 36500),
  learningStep: integer(0, 2),
  reps: positive,
  lapses: integer(),
});
const cardState = object(
  {
    ...lessonKey,
    flashcardId: id,
    flashcardRevision: positive,
    collectionPath: common("ResourcePath"),
    schedulerConfigId: text(128),
    dueAt: timestamp,
    lastReviewedAt: timestamp,
    firstReviewedAt: timestamp,
    scheduleKind,
    reviewCount: positive,
    reviewCycleId: uuid,
    recordVersion: positive,
    schedulerState: fsrsState,
  },
  ["reviewCycleId"],
);

export const rabfSchema = {
  $schema: "https://json-schema.org/draft/2020-12/schema",
  ...object({
    format: value("repoacademy-backup"),
    formatVersion: value("1.0.0"),
    exportedAt: timestamp,
    applicationVersion,
    data: object({
      contentReferences: array(
        object({
          provider: value("github"),
          repositoryId: pattern("^[1-9][0-9]{0,15}$(?![\\s\\S])", 16),
          owner: pattern("^[A-Za-z0-9-]{1,39}$(?![\\s\\S])", 39),
          repository: pattern(
            "^(?!\\.{1,2}$)[A-Za-z0-9_.-]{1,100}$(?![\\s\\S])",
            100,
          ),
          contentId: id,
          commitSha: pattern("^[a-f0-9]{40}$(?![\\s\\S])", 40),
          schemaVersion: version,
          contentVersion: version,
          title: common("Title"),
          description: common("Description"),
          language: common("Language"),
          authors: array(common("Author"), 100),
          license: common("License"),
          firstImportedAt: timestamp,
        }),
      ),
      libraryEntries: array(
        object(
          {
            snapshotKey,
            status: choice("active", "removed"),
            addedAt: timestamp,
            removedAt: timestamp,
            reactivatedAt: timestamp,
          },
          ["removedAt", "reactivatedAt"],
        ),
      ),
      lessonProgress: array(
        object(
          {
            ...lessonKey,
            lessonRevision: positive,
            startedAt: timestamp,
            lastAccessedAt: timestamp,
            completedAt: timestamp,
            status: choice("in-progress", "completed"),
          },
          ["completedAt"],
        ),
      ),
      studyPositions: array(object({ ...lessonKey, updatedAt: timestamp })),
      quizSessions: array(
        object(
          {
            ...lessonKey,
            activityId: id,
            sessionId: uuid,
            status: choice("in-progress", "completed", "abandoned"),
            questions: {
              ...array(
                object({ id, revision: positive, type: questionType }),
                1000,
              ),
              minItems: 1,
            },
            currentQuestionId: id,
            draftAnswers: array(object({ questionId: id, answer }), 1000),
            revealedHintQuestionIds: array(id, 1000),
            startedAt: timestamp,
            updatedAt: timestamp,
            completedAt: timestamp,
            abandonedAt: timestamp,
          },
          ["completedAt", "abandonedAt"],
        ),
      ),
      questionAttempts: array(
        object({
          attemptId: uuid,
          sessionId: uuid,
          questionId: id,
          questionRevision: positive,
          questionType,
          selectedAnswer: answer,
          correctAnswer: answer,
          isCorrect: flag,
          confirmedAt: timestamp,
          hintUsed: flag,
        }),
      ),
      flashcardStates: array(cardState),
      reviewLogs: array(
        object(
          {
            reviewId: uuid,
            flashcardStateKey: compoundKey,
            flashcardRevision: positive,
            schedulerConfigId: text(128),
            rating: choice("again", "hard", "good", "easy"),
            reviewedAt: timestamp,
            previousState: nullable(cardState),
            resultingState: cardState,
            previousRecordVersion: nullable(positive),
            resultingRecordVersion: positive,
            reviewCycleId: uuid,
          },
          ["reviewCycleId"],
        ),
      ),
      schedulerConfigurations: array(
        object({
          schedulerConfigId: text(128),
          algorithm: text(32),
          modelVersion: text(32),
          libraryVersion: version,
          stateFormatVersion: positive,
          desiredRetention: numeric(0, 1),
          weights: array(numeric(0, 100), 32),
          learningSteps: array(text(16), 10),
          relearningSteps: array(text(16), 10),
          maximumIntervalDays: positive,
          enableFuzz: flag,
          enableShortTerm: flag,
          allowModelOverride: flag,
          graduatingInterval: positive,
          clearStatsOnForget: flag,
          createdAt: timestamp,
        }),
        1,
      ),
      xpEvents: array(
        object({
          eventType: choice(
            "lesson-first-completed",
            "scheduled-review-completed",
          ),
          amount: positive,
          occurredAt: timestamp,
          policyVersion: version,
          source: oneOf(
            object({
              type: value("lesson-completion"),
              ...lessonKey,
              lessonRevision: positive,
            }),
            object({
              type: value("flashcard-review"),
              flashcardKey: compoundKey,
              flashcardStateKey: compoundKey,
              reviewId: uuid,
              reviewCycleId: uuid,
            }),
          ),
        }),
      ),
      portablePreferences: object({}),
    }),
  }),
};
