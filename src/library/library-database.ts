import Dexie from "dexie";
import type { Table } from "dexie";
import type { CatalogCache } from "../catalog/contracts";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import type { LibraryEntry, LibraryReference } from "./contracts";

export const validatorVersion = "racs-0a5d55c-theory-v1";
export const generationKey = "dataGenerationId";

export interface ManifestCache {
  snapshotKey: string;
  manifest: SnapshotInspection["manifest"];
  schemaVersion: string;
  validatorVersion: string;
  validatedAt: number;
  lastAccessedAt: number;
  byteLength: number;
}

export interface ResourceCache {
  snapshotKey: string;
  resourcePath: string;
  resourceType: "json" | "markdown";
  mediaType: "application/json" | "text/markdown";
  payload: SnapshotInspection["resources"][number]["payload"];
  byteLength: number;
  fetchedAt: number;
  validatedAt: number;
  lastAccessedAt: number;
  validatorVersion: string;
}

class LibraryDatabase extends Dexie {
  declare contentReferences: Table<LibraryReference, string>;
  declare libraryEntries: Table<LibraryEntry, string>;
  declare manifestCache: Table<ManifestCache, string>;
  declare resourceCache: Table<ResourceCache, [string, string]>;
  declare catalogCache: Table<CatalogCache, string>;
  declare systemMetadata: Table<
    { key: string; value: string | number },
    string
  >;

  constructor() {
    super("repoacademy", { cache: "disabled" });
    this.version(1).stores({
      contentReferences:
        "snapshotKey, &[contentKey+contentVersion], contentKey",
      libraryEntries: "snapshotKey, status",
      manifestCache: "snapshotKey, lastAccessedAt",
      resourceCache:
        "[snapshotKey+resourcePath], snapshotKey, lastAccessedAt, [resourceType+lastAccessedAt]",
      systemMetadata: "key",
    });
    this.version(2).stores({ catalogCache: "catalogKey" });
  }
}

export const db = new LibraryDatabase();
