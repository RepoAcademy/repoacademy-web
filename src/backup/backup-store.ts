import { version as applicationVersion } from "../../package.json";
import { ContentError } from "../content/contracts";
import { parseContentJson } from "../content/parse-json";
import {
  bumpDataRevision,
  dataRevisionKey,
  db,
  generationKey,
} from "../library/library-database";
import { activityKey } from "../library/quiz-contracts";
import {
  BackupError,
  backupFormat,
  backupSummary,
  formatVersion,
  maximumBackupBytes,
} from "./backup-contract";
import type { Backup, BackupData } from "./backup-contract";
import { referenceKeys, validateBackup } from "./validate-backup";

export const portableTables = [
  db.contentReferences,
  db.libraryEntries,
  db.lessonProgress,
  db.studyPositions,
  db.quizSessions,
  db.questionAttempts,
  db.flashcardStates,
  db.reviewLogs,
  db.schedulerConfigurations,
  db.xpEvents,
];

type Without<T, K extends PropertyKey> = T extends object ? Omit<T, K> : never;

function omit<T extends object, K extends keyof T>(
  value: T,
  ...keys: K[]
): Without<T, K> {
  const copy = { ...value };
  for (const key of keys) delete copy[key];
  return copy as unknown as Without<T, K>;
}

async function readBackupData(): Promise<BackupData> {
  const [
    references,
    entries,
    lessons,
    positions,
    sessions,
    questionAttempts,
    flashcardStates,
    reviewLogs,
    schedulerConfigurations,
    rewards,
  ] = await Promise.all([
    db.contentReferences.toArray(),
    db.libraryEntries.toArray(),
    db.lessonProgress.toArray(),
    db.studyPositions.toArray(),
    db.quizSessions.toArray(),
    db.questionAttempts.toArray(),
    db.flashcardStates.toArray(),
    db.reviewLogs.toArray(),
    db.schedulerConfigurations.toArray(),
    db.xpEvents.toArray(),
  ]);
  return {
    contentReferences: references.map((row) =>
      omit(row, "snapshotKey", "contentKey"),
    ),
    libraryEntries: entries.map((row) => omit(row, "recordVersion")),
    lessonProgress: lessons.map((row) => omit(row, "recordVersion")),
    studyPositions: positions.map((row) => omit(row, "recordVersion")),
    quizSessions: sessions.map((row) =>
      omit(row, "recordVersion", "activityKey", "activeActivityKey"),
    ),
    questionAttempts,
    flashcardStates,
    reviewLogs,
    schedulerConfigurations,
    xpEvents: rewards.map((row) =>
      "flashcardKey" in row
        ? omit(row, "rewardKey", "flashcardKey")
        : omit(row, "rewardKey"),
    ),
    portablePreferences: {},
  };
}

export async function createBackup(exportedAt = Date.now()) {
  const data = await db.transaction("r", portableTables, readBackupData);
  const backup: Backup = {
    format: backupFormat,
    formatVersion,
    applicationVersion,
    exportedAt,
    data,
  };
  const json = JSON.stringify(backup);
  const blob = new Blob([json], { type: "application/json" });
  if (blob.size > maximumBackupBytes)
    throw new BackupError(
      "RABF-LIM-001",
      "O backup excede o limite de 50 MiB.",
    );
  validateBackup(backup);
  return {
    blob,
    exportedAt,
    filename: `repoacademy-backup-${new Date(exportedAt).toISOString().replaceAll(":", "-")}.json`,
  };
}

export function readDataInventory() {
  return db.transaction(
    "r",
    [...portableTables, db.systemMetadata],
    async () => {
      const [version, active, completed, attempts, cards, reviews, xp] =
        await Promise.all([
          readDataVersion(),
          db.libraryEntries.where("status").equals("active").count(),
          db.lessonProgress
            .filter(({ status }) => status === "completed")
            .count(),
          db.questionAttempts.count(),
          db.flashcardStates.count(),
          db.reviewLogs.count(),
          readTotalExperience(),
        ]);
      return {
        version,
        summary: { active, completed, attempts, cards, reviews, xp },
      };
    },
  );
}

export async function readDataVersion() {
  const [generation, revision] = await db.systemMetadata.bulkGet([
    generationKey,
    dataRevisionKey,
  ]);
  return { generation: generation?.value, revision: revision?.value };
}

export type DataVersion = Awaited<ReturnType<typeof readDataVersion>>;

export async function requireDataVersion(expected: DataVersion) {
  const actual = await readDataVersion();
  if (
    expected.generation !== actual.generation ||
    expected.revision !== actual.revision
  )
    throw new BackupError(
      "RABF-CONFLICT",
      "Os dados locais mudaram. Confira a prévia atualizada antes de confirmar.",
    );
}

async function readTotalExperience() {
  let total = 0;
  await db.xpEvents.each(({ amount }) => {
    total += amount;
  });
  return total;
}

export async function resetPortableData() {
  await Promise.all(portableTables.map((table) => table.clear()));
  await db.systemMetadata.put({
    key: generationKey,
    value: crypto.randomUUID(),
  });
  await bumpDataRevision();
}

export async function replaceWithBackup(plan: RestorePlan) {
  const { data } = plan.backup;
  const references = data.contentReferences.map((row) => ({
    ...row,
    ...referenceKeys(row),
  }));
  const versioned = <T extends object>(row: T) => ({
    ...row,
    recordVersion: 1,
  });
  const sessions = data.quizSessions.map((row) => ({
    ...versioned(row),
    activityKey: activityKey(row),
    ...(row.status === "in-progress"
      ? { activeActivityKey: activityKey(row) }
      : {}),
  }));
  return db.transaction(
    "rw",
    [...portableTables, db.systemMetadata],
    async () => {
      await requireDataVersion(plan.version);
      await resetPortableData();
      await Promise.all([
        db.contentReferences.bulkAdd(references),
        db.libraryEntries.bulkAdd(data.libraryEntries.map(versioned)),
        db.lessonProgress.bulkAdd(data.lessonProgress.map(versioned)),
        db.studyPositions.bulkAdd(data.studyPositions.map(versioned)),
        db.quizSessions.bulkAdd(sessions),
        db.questionAttempts.bulkAdd(data.questionAttempts),
        db.flashcardStates.bulkAdd(data.flashcardStates),
        db.reviewLogs.bulkAdd(data.reviewLogs),
        db.schedulerConfigurations.bulkAdd(data.schedulerConfigurations),
        db.xpEvents.bulkAdd(plan.rewards),
      ]);
    },
  );
}

export type RestorePlan = Awaited<ReturnType<typeof prepareRestore>>;

export async function prepareRestore(file: File) {
  if (file.size > maximumBackupBytes)
    throw new BackupError(
      "RABF-LIM-001",
      "O arquivo excede o limite de 50 MiB.",
    );
  const bytes = await file.arrayBuffer().catch(() => {
    throw new BackupError(
      "RABF-IO-001",
      "Não foi possível ler o arquivo selecionado.",
    );
  });
  let json;
  try {
    json = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      bytes,
    );
  } catch {
    throw new BackupError(
      "RABF-SYN-001",
      "O arquivo precisa estar codificado em UTF-8.",
    );
  }
  let value;
  try {
    value = parseContentJson(json, file.name);
  } catch (error) {
    if (!(error instanceof ContentError)) throw error;
    throw new BackupError(error.code.replace("RACS-", "RABF-"), error.message);
  }
  const validated = validateBackup(value);
  return {
    ...validated,
    ...(await readDataInventory()),
    incoming: backupSummary(validated.backup.data),
    filename: file.name,
  };
}

export function deleteStudyData(expected: DataVersion) {
  return db.transaction(
    "rw",
    [...portableTables, db.systemMetadata],
    async () => {
      await requireDataVersion(expected);
      await resetPortableData();
    },
  );
}

const lastExportKey = "lastBackupExportAt";

export async function readLastBackupExport() {
  const record = await db.systemMetadata.get(lastExportKey);
  return typeof record?.value === "number" ? record.value : undefined;
}

export function noteBackupExport(exportedAt: number) {
  return db.systemMetadata.put({ key: lastExportKey, value: exportedAt });
}
