import { ContentError } from "./contracts";
import type { ContentSource, Snapshot } from "./contracts";
import { parseContentJson } from "./parse-json";

const REST = "https://api.github.com";
const RAW = "https://raw.githubusercontent.com";
const repositoryAddress =
  /^https:\/\/github\.com\/([A-Za-z0-9-]{1,39})\/([A-Za-z0-9_.-]{1,100})\/?$/i;
const revisionPattern = /^[a-f0-9]{40}$(?![\s\S])/;
const validPath = /^[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)*$/;
const secondsPerRequest = 30;

function isSafeSegment(segment: string) {
  return segment !== "." && segment !== "..";
}

function repositoryParts(url: string) {
  const match = repositoryAddress.exec(url.trim());
  const owner = match?.[1];
  const repository = match?.[2];
  if (!owner || !repository || !isSafeSegment(repository)) {
    throw new ContentError(
      "RACS-SEC-002",
      "Informe a URL HTTPS de um repositório do GitHub.",
    );
  }
  return { owner, repository };
}

async function boundedText(
  fetcher: typeof fetch,
  url: string,
  byteLimit: number,
  file: string,
  signal?: AbortSignal,
): Promise<string> {
  const timeout = AbortSignal.timeout(secondsPerRequest * 1000);
  const requestSignal = signal ? AbortSignal.any([signal, timeout]) : timeout;
  try {
    const response = await fetcher(url, {
      credentials: "omit",
      mode: "cors",
      redirect: "error",
      referrerPolicy: "no-referrer",
      signal: requestSignal,
    });
    if (
      response.status === 429 ||
      (response.status === 403 &&
        (response.headers.get("x-ratelimit-remaining") === "0" ||
          response.headers.has("retry-after")))
    ) {
      await response.body?.cancel();
      throw new ContentError(
        "RACS-IO-002",
        "O GitHub limitou a consulta. Tente novamente mais tarde.",
        file,
      );
    }
    if (response.status === 404) {
      await response.body?.cancel();
      throw new ContentError(
        "RACS-REF-001",
        "Repositório ou arquivo não encontrado.",
        file,
      );
    }
    if (!response.ok || !response.body) {
      await response.body?.cancel();
      throw new ContentError(
        "RACS-IO-001",
        "Não foi possível ler o conteúdo público.",
        file,
      );
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
    let total = 0;
    let text = "";
    try {
      for (;;) {
        const chunk = await reader.read();
        if (chunk.done) {
          try {
            return text + decoder.decode();
          } catch {
            throw new ContentError(
              "RACS-SYN-001",
              "O arquivo não é UTF-8 válido.",
              file,
            );
          }
        }
        total += chunk.value.byteLength;
        if (total > byteLimit) {
          throw new ContentError(
            "RACS-LIM-001",
            "O arquivo excede o limite de bytes.",
            file,
          );
        }
        try {
          text += decoder.decode(chunk.value, { stream: true });
        } catch {
          throw new ContentError(
            "RACS-SYN-001",
            "O arquivo não é UTF-8 válido.",
            file,
          );
        }
      }
    } finally {
      await reader.cancel().catch(() => undefined);
      reader.releaseLock();
    }
  } catch (error) {
    if (error instanceof ContentError) throw error;
    throw new ContentError(
      "RACS-IO-001",
      "A leitura falhou ou foi interrompida.",
      file,
    );
  }
}

function metadata(text: string, file: string): Record<string, unknown> {
  const data = parseContentJson(text, file);
  if (data && typeof data === "object" && !Array.isArray(data)) {
    return data as Record<string, unknown>;
  }
  throw new ContentError("RACS-IO-001", "Resposta inesperada do GitHub.", file);
}

export function githubSource(
  fetcher: typeof fetch = fetch,
  pinned?: { repositoryId: string; commitSha: string },
): ContentSource {
  return {
    async resolve(url, signal): Promise<Snapshot> {
      const { owner, repository } = repositoryParts(url);
      const repoUrl = `${REST}/repos/${owner}/${repository}`;
      const repo = metadata(
        await boundedText(fetcher, repoUrl, 64 * 1024, "repositório", signal),
        "repositório",
      );
      if (
        !Number.isSafeInteger(repo.id) ||
        Number(repo.id) <= 0 ||
        repo.private !== false ||
        typeof repo.full_name !== "string" ||
        repo.full_name.toLowerCase() !==
          `${owner}/${repository}`.toLowerCase() ||
        typeof repo.default_branch !== "string" ||
        !repo.default_branch
      ) {
        throw new ContentError(
          "RACS-SEC-002",
          "Não foi possível confirmar a identidade do repositório público.",
        );
      }
      const canonical = repositoryParts(`https://github.com/${repo.full_name}`);
      if (pinned) {
        if (
          String(repo.id) !== pinned.repositoryId ||
          !revisionPattern.test(pinned.commitSha)
        ) {
          throw new ContentError(
            "RACS-SEC-002",
            "A origem pública não corresponde à revisão recomendada.",
          );
        }
        return {
          provider: "github",
          repositoryId: String(repo.id),
          ...canonical,
          sha: pinned.commitSha,
        };
      }
      const branchParts = repo.default_branch.split("/");
      if (branchParts.some((part) => !part || !isSafeSegment(part))) {
        throw new ContentError(
          "RACS-IO-001",
          "O GitHub retornou uma referência inesperada.",
        );
      }
      const ref = branchParts.map(encodeURIComponent).join("/");
      const revision = metadata(
        await boundedText(
          fetcher,
          `${repoUrl}/git/ref/heads/${ref}`,
          64 * 1024,
          "revisão",
          signal,
        ),
        "revisão",
      );
      const object = revision.object as
        { sha?: unknown; type?: unknown } | null | undefined;
      if (
        revision.ref !== `refs/heads/${repo.default_branch}` ||
        object?.type !== "commit" ||
        typeof object.sha !== "string" ||
        !revisionPattern.test(object.sha)
      ) {
        throw new ContentError(
          "RACS-IO-001",
          "O GitHub não retornou a revisão completa do conteúdo.",
        );
      }
      return {
        provider: "github",
        repositoryId: String(repo.id),
        ...canonical,
        sha: object.sha,
      };
    },
    read(snapshot, path, byteLimit, signal) {
      const segments = path.split("/");
      const { owner, repository } = repositoryParts(
        `https://github.com/${snapshot.owner}/${snapshot.repository}`,
      );
      if (
        owner !== snapshot.owner ||
        repository !== snapshot.repository ||
        !revisionPattern.test(snapshot.sha) ||
        path.length > 512 ||
        segments.length > 20 ||
        !validPath.test(path) ||
        !segments.every(isSafeSegment) ||
        segments.some((segment) => /[^A-Za-z0-9._-]/.test(segment))
      ) {
        throw new ContentError(
          "RACS-SEC-001",
          "Caminho do recurso não permitido.",
          path,
        );
      }
      return boundedText(
        fetcher,
        `${RAW}/${owner}/${repository}/${snapshot.sha}/${path}`,
        byteLimit,
        path,
        signal,
      );
    },
  };
}
