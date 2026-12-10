import { ContentError } from "../../src/content/contracts";
import { githubSource } from "../../src/content/github-source";
import { inspectSnapshot } from "../../src/content/inspect-snapshot";

export async function inspect(address: string) {
  try {
    return { inspection: await inspectSnapshot(githubSource(), address) };
  } catch (error) {
    if (error instanceof ContentError) {
      return { error: { code: error.code, file: error.file } };
    }
    throw error;
  }
}

declare global {
  interface Window {
    contentProbe: typeof inspect;
  }
}

window.contentProbe = inspect;
