import { ContentError } from "./contracts";

const whitespace = new Set([" ", "\t", "\r", "\n"]);

export function parseContentJson(text: string, file: string): unknown {
  const scopes: (Set<string> | null)[] = [];
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === "{" || character === "[") {
      scopes.push(character === "{" ? new Set() : null);
      if (scopes.length > 32) {
        throw new ContentError("RACS-LIM-001", "JSON excede 32 níveis.", file);
      }
    } else if (character === "}" || character === "]") {
      scopes.pop();
    } else if (character === '"') {
      const start = index;
      index += 1;
      while (index < text.length && text[index] !== '"') {
        index += text[index] === "\\" ? 2 : 1;
      }
      const properties = scopes.at(-1);
      let separator = index + 1;
      while (
        separator < text.length &&
        whitespace.has(text.charAt(separator))
      ) {
        separator += 1;
      }
      if (properties && text[separator] === ":") {
        let key: string;
        try {
          key = JSON.parse(text.slice(start, index + 1));
        } catch {
          throw new ContentError("RACS-SYN-001", "JSON inválido.", file);
        }
        if (properties.has(key)) {
          throw new ContentError("RACS-SYN-002", "Chave JSON duplicada.", file);
        }
        properties.add(key);
      }
    }
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    throw new ContentError("RACS-SYN-001", "JSON inválido.", file);
  }
}
