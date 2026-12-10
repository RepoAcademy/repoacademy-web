import { ContentError } from "../content/contracts";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import type { CatalogEntry } from "./contracts";

const projectedFields = [
  "schemaVersion",
  "contentVersion",
  "title",
  "description",
  "language",
  "license",
  "difficulty",
  "tags",
  "cover",
  "objectives",
  "prerequisites",
] as const;

function equalProjection(expected: unknown, actual: unknown) {
  if (Array.isArray(expected)) {
    return (
      Array.isArray(actual) &&
      expected.length === actual.length &&
      expected.every((value, index) => value === actual[index])
    );
  }
  return expected === actual;
}

export function verifyCatalogEntry(
  entry: CatalogEntry,
  inspection: SnapshotInspection,
) {
  const { snapshot, authors, manifest } = inspection;
  if (
    snapshot.sha !== entry.source.commitSha ||
    snapshot.repositoryId !== entry.source.repositoryId ||
    inspection.contentId !== entry.contentId ||
    authors.length !== entry.authors.length ||
    !entry.authors.every(
      (author, index) =>
        author.name === authors[index]?.name &&
        author.url === authors[index]?.url,
    ) ||
    !projectedFields.every((field) =>
      equalProjection(entry[field], manifest[field]),
    )
  ) {
    throw new ContentError(
      "CAT-MISMATCH",
      "A revisão do curso não corresponde aos dados do catálogo oficial.",
      "repoacademy.json",
    );
  }
}
