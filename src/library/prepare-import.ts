import type { ContentSource } from "../content/contracts";
import { inspectSnapshot } from "../content/inspect-snapshot";
import type { LibraryRepository, PreparedImport } from "./contracts";

export async function prepareImport(
  source: ContentSource,
  library: LibraryRepository,
  url: string,
  signal: AbortSignal,
): Promise<PreparedImport> {
  const generation = await library.generation();
  signal.throwIfAborted();
  const inspection = await inspectSnapshot(source, url, signal);
  signal.throwIfAborted();
  const status = await library.classify(inspection);
  signal.throwIfAborted();
  return { generation, inspection, status };
}
