import type { SnapshotInspection } from "../content/inspect-snapshot";

export interface CatalogEntry {
  source: {
    provider: "github";
    repositoryId: string;
    owner: string;
    repository: string;
    commitSha: string;
  };
  contentId: string;
  schemaVersion: string;
  contentVersion: string;
  title: string;
  description: string;
  language: string;
  authors: SnapshotInspection["authors"];
  license: string;
  reviewedAt: string;
  difficulty?: "beginner" | "intermediate" | "advanced";
  tags?: string[];
  cover?: string;
  objectives?: string[];
  prerequisites?: string[];
}

export interface CatalogDocument {
  catalogSchemaVersion: "1.0.0";
  updatedAt: string;
  entries: CatalogEntry[];
}

export interface CatalogCache {
  catalogKey: string;
  catalogSchemaVersion: "1.0.0";
  sourceCommitSha: string;
  payload: CatalogDocument;
  fetchedAt: number;
  validatedAt: number;
  lastCheckedAt: number;
  validatorVersion: string;
  failed?: boolean;
}

export function entryPath(entry: CatalogEntry) {
  return `/explorar/${entry.source.provider}/${entry.source.repositoryId}/${entry.contentId}`;
}
