import type { ContentSource } from "../content/contracts";
import { inspectSnapshot } from "../content/inspect-snapshot";
import type { SnapshotInspection } from "../content/inspect-snapshot";
import type { LibraryRepository, PreparedImport } from "./contracts";

export async function prepareImport(
  source: ContentSource,
  library: LibraryRepository,
  url: string,
  signal: AbortSignal,
  verify?: (inspection: SnapshotInspection) => void,
): Promise<PreparedImport> {
  const generation = await library.generation();
  signal.throwIfAborted();
  const inspection = await inspectSnapshot(source, url, signal);
  signal.throwIfAborted();
  verify?.(inspection);
  const status = await library.classify(inspection);
  signal.throwIfAborted();
  return { generation, inspection, status };
}
