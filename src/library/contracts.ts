import type { SnapshotInspection } from "../content/inspect-snapshot";

export type ImportStatus =
  "new" | "active" | "removed" | "another-version" | "conflict";

export interface LibraryReference {
  snapshotKey: string;
  contentKey: string;
  provider: "github";
  repositoryId: string;
  owner: string;
  repository: string;
  commitSha: string;
  contentId: string;
  schemaVersion: string;
  contentVersion: string;
  title: string;
  description: string;
  language: string;
  authors: SnapshotInspection["authors"];
  license: string;
  firstImportedAt: number;
}

export interface LibraryEntry {
  snapshotKey: string;
  status: "active" | "removed";
  addedAt: number;
  removedAt?: number;
  reactivatedAt?: number;
  recordVersion: number;
}

export interface LibraryItem {
  generation: string;
  reference: LibraryReference;
  entry: LibraryEntry;
}

export interface PreparedImport {
  generation: string;
  inspection: SnapshotInspection;
  status: ImportStatus;
}

export function contentIdentity(inspection: SnapshotInspection) {
  const { provider, repositoryId, sha } = inspection.snapshot;
  const parts = [provider, repositoryId, inspection.contentId];
  return {
    contentKey: JSON.stringify(parts),
    snapshotKey: JSON.stringify([...parts, sha]),
  };
}

export interface LibraryRepository {
  generation(): Promise<string>;
  classify(inspection: SnapshotInspection): Promise<ImportStatus>;
  save(prepared: PreparedImport): Promise<"added" | "restored" | "existing">;
  remove(entry: LibraryEntry, generation: string): Promise<void>;
  observe(next: (items: LibraryItem[]) => void, error: () => void): () => void;
}
