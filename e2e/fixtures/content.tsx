import { createRoot } from "react-dom/client";
import { ContentError } from "../../src/content/contracts";
import { githubSource } from "../../src/content/github-source";
import { inspectSnapshot } from "../../src/content/inspect-snapshot";
import { TheoryLesson } from "../../src/content/TheoryLesson";
import { validateTheoryMarkdown } from "../../src/content/theory-markdown";

const container = document.getElementById("lesson");
if (!container) throw new Error("Área de aula não encontrada.");
const root = createRoot(container);

function renderTheory(markdown: string) {
  try {
    const safe = validateTheoryMarkdown(markdown, "lesson.md");
    root.render(<TheoryLesson markdown={safe} />);
    return { rendered: true };
  } catch (error) {
    if (error instanceof ContentError) {
      return { error: { code: error.code, file: error.file } };
    }
    throw error;
  }
}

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
    renderTheory: typeof renderTheory;
  }
}

window.contentProbe = inspect;
window.renderTheory = renderTheory;
