import { catalog } from "@repoacademy/spec/dist/catalog-validator.cjs";
import { ContentError } from "../content/contracts";
import { githubSource } from "../content/github-source";
import { parseContentJson } from "../content/parse-json";
import { db } from "../library/library-database";
import type { CatalogCache, CatalogDocument } from "./contracts";
import { entryPath } from "./contracts";

const catalogKey = "github:1491437335";
const catalogUrl = "https://github.com/RepoAcademy/repoacademy-catalog";
const validatorVersion = "catalog-27f13e4-v1";
export const catalogCheckInterval = 24 * 60 * 60 * 1000;

function validDocument(value: unknown): value is CatalogDocument {
  if (!catalog(value)) return false;
  const document = value as CatalogDocument;
  const identities = new Set<string>();
  return document.entries.every((entry) => {
    const key = entryPath(entry);
    if (
      identities.has(key) ||
      Date.parse(entry.reviewedAt) > Date.parse(document.updatedAt)
    ) {
      return false;
    }
    identities.add(key);
    return true;
  });
}

export async function readCatalogCache() {
  const stored = await db.catalogCache.get(catalogKey).catch(() => undefined);
  if (stored && validDocument(stored.payload)) return stored;
}

export async function refreshCatalog(
  stored: CatalogCache | undefined,
  signal: AbortSignal,
) {
  const startedAt = Date.now();
  const source = githubSource();
  let next: CatalogCache;
  try {
    const snapshot = await source.resolve(catalogUrl, signal);
    if (`${snapshot.provider}:${snapshot.repositoryId}` !== catalogKey) {
      throw new ContentError(
        "CAT-SOURCE",
        "A origem do catálogo oficial não corresponde à esperada.",
      );
    }
    const sameRevision =
      stored?.sourceCommitSha === snapshot.sha &&
      stored.validatorVersion === validatorVersion;
    const payload = sameRevision
      ? stored.payload
      : parseContentJson(
          await source.read(snapshot, "catalog.json", 256 * 1024, signal),
          "catalog.json",
        );
    if (!validDocument(payload)) {
      throw new ContentError(
        "CAT-INVALID",
        "O catálogo oficial não passou na validação.",
      );
    }
    const validatedAt = Date.now();
    next = {
      catalogKey,
      catalogSchemaVersion: payload.catalogSchemaVersion,
      sourceCommitSha: snapshot.sha,
      payload,
      fetchedAt: sameRevision ? stored.fetchedAt : validatedAt,
      validatedAt,
      lastCheckedAt: startedAt,
      validatorVersion,
    };
  } catch (error) {
    signal.throwIfAborted();
    if (!stored) throw error;
    next = { ...stored, lastCheckedAt: startedAt, failed: true };
  }
  signal.throwIfAborted();
  return db
    .transaction("rw", db.catalogCache, async () => {
      const current = await db.catalogCache.get(catalogKey);
      signal.throwIfAborted();
      if (
        current &&
        validDocument(current.payload) &&
        (current.lastCheckedAt > startedAt ||
          (next.failed && current.sourceCommitSha !== next.sourceCommitSha))
      ) {
        return current;
      }
      await db.catalogCache.put(next);
      return next;
    })
    .catch(() => {
      signal.throwIfAborted();
      return next;
    });
}
