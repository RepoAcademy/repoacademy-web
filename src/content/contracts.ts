export interface Reference {
  id: string;
  path: string;
}

export interface Snapshot {
  readonly provider: "github";
  readonly repositoryId: string;
  readonly owner: string;
  readonly repository: string;
  readonly sha: string;
}

export interface ContentSource {
  resolve(url: string, signal?: AbortSignal): Promise<Snapshot>;
  read(
    snapshot: Snapshot,
    path: string,
    byteLimit: number,
    signal?: AbortSignal,
  ): Promise<string>;
}

export class ContentError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly file?: string,
  ) {
    super(message);
    this.name = "ContentError";
  }
}
