import { version as applicationVersion } from "../../package.json";
import { db } from "../library/library-database";
import {
  BackupError,
  backupFormat,
  formatVersion,
  maximumBackupBytes,
} from "./backup-contract";
import type { Backup, BackupData } from "./backup-contract";
import { validateBackup } from "./validate-backup";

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
