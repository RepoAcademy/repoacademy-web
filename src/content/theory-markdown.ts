import type { Nodes } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { ContentError } from "./contracts";

declare const validatedTheory: unique symbol;
export type TheoryMarkdown = string & { readonly [validatedTheory]: true };

const parser = unified().use(remarkParse).use(remarkGfm).freeze();
const allowed = new Set([
  "root",
  "paragraph",
  "heading",
  "text",
  "emphasis",
  "strong",
  "delete",
  "list",
  "listItem",
  "blockquote",
  "thematicBreak",
  "break",
  "inlineCode",
  "code",
  "table",
  "tableRow",
  "tableCell",
  "link",
  "linkReference",
  "definition",
]);
const maxBytes = 512 * 1024;
const maxNodes = 50_000;
const maxDepth = 64;

export function externalHttpsUrl(value: string): string | undefined {
  if (!/^https:\/\/[^/?#]/i.test(value) || /[\s\\]/u.test(value)) {
    return undefined;
  }
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      url.hostname &&
      !url.username &&
      !url.password
    ) {
      return url.href;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function validateTheoryMarkdown(
  text: string,
  file: string,
): TheoryMarkdown {
  if (
    text.length > maxBytes ||
    new TextEncoder().encode(text).byteLength > maxBytes
  ) {
    throw new ContentError("RACS-LIM-001", "O Markdown excede 512 KiB.", file);
  }
  if (!text.trim()) {
    throw new ContentError(
      "RACS-STR-002",
      "O arquivo de teoria está vazio.",
      file,
    );
  }

  let tree;
  try {
    tree = parser.parse(text);
  } catch (error) {
    if (error instanceof RangeError) {
      throw new ContentError(
        "RACS-LIM-001",
        "O Markdown excede o limite de complexidade.",
        file,
      );
    }
    throw error;
  }

  const pending: { node: Nodes; depth: number }[] = [{ node: tree, depth: 0 }];
  let count = 0;
  while (pending.length > 0) {
    const entry = pending.pop();
    if (!entry) break;
    const { node, depth } = entry;
    if (++count > maxNodes || depth > maxDepth) {
      throw new ContentError(
        "RACS-LIM-001",
        "O Markdown excede o limite de complexidade.",
        file,
      );
    }
    if (node.type === "html") {
      throw new ContentError(
        "RACS-SEC-003",
        "HTML do autor não é permitido em Markdown.",
        file,
      );
    }
    if (!allowed.has(node.type)) {
      throw new ContentError(
        "RACS-VER-002",
        "O Markdown usa um recurso fora do recorte teórico.",
        file,
      );
    }
    if (
      (node.type === "link" || node.type === "definition") &&
      !externalHttpsUrl(node.url)
    ) {
      throw new ContentError(
        "RACS-SEC-002",
        "Use somente links externos HTTPS absolutos, sem credenciais.",
        file,
      );
    }
    if (node.type === "blockquote") {
      const paragraph = node.children[0];
      const first =
        paragraph?.type === "paragraph" ? paragraph.children[0] : undefined;
      if (
        first?.type === "text" &&
        /^\[!(?:NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]/i.test(first.value)
      ) {
        throw new ContentError(
          "RACS-VER-002",
          "Alertas do GitHub não fazem parte deste recorte.",
          file,
        );
      }
    }
    if ("children" in node) {
      for (const child of node.children)
        pending.push({ node: child, depth: depth + 1 });
    }
  }
  return text as TheoryMarkdown;
}
