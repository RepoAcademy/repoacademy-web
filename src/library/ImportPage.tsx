import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router";
import type { CatalogEntry } from "../catalog/contracts";
import { verifyCatalogEntry } from "../catalog/verify-entry";
import { ContentError } from "../content/contracts";
import { githubSource } from "../content/github-source";
import type { PreparedImport } from "./contracts";
import { library } from "./indexed-library";
import { prepareImport } from "./prepare-import";
import styles from "./library.module.css";

type ImportState =
  | { kind: "idle" | "checking" }
  | { kind: "preview" | "saving"; prepared: PreparedImport }
  | { kind: "done"; message: string }
  | { kind: "error"; message: string; detail?: string };

function errorState(error: unknown, fallback: string): ImportState {
  if (error instanceof ContentError) {
    return {
      kind: "error",
      message: error.message,
      detail: [error.code, error.file].filter(Boolean).join(" · "),
    };
  }
  return { kind: "error", message: fallback };
}

const notices = {
  new: "",
  active: "Esta revisão já está na sua biblioteca.",
  removed: "Esta revisão foi removida. Você pode readicioná-la.",
  "another-version":
    "Outra versão deste conteúdo já está na biblioteca. As duas versões ficarão disponíveis.",
  conflict:
    "Sua biblioteca já conhece esta versão com outro commit. Peça uma nova versão ao autor antes de importar.",
};

export default function ImportPage() {
  return (
    <section className={styles.screen}>
      <header className={styles.intro}>
        <h1>Importar conteúdo</h1>
        <p>
          Adicione à biblioteca um repositório público do GitHub compatível com
          a RACS.
        </p>
        <a
          href="https://github.com/RepoAcademy/repoacademy-spec/blob/0a5d55c6fdf67a4ef8f89ae20c0fcdfd471a0035/README.md"
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar a especificação RACS (link externo)
        </a>
      </header>
      <ImportFlow />
    </section>
  );
}

export function ImportFlow({ official }: { official?: CatalogEntry }) {
  const [address, setAddress] = useState("");
  const [state, setState] = useState<ImportState>({ kind: "idle" });
  const pending = useRef<AbortController | null>(null);
  const preview = useRef<HTMLHeadingElement>(null);
  const busy = state.kind === "checking" || state.kind === "saving";

  useEffect(() => () => pending.current?.abort(), []);
  useEffect(() => {
    if (state.kind === "preview") preview.current?.focus();
  }, [state.kind]);

  async function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || busy) return;
    const controller = new AbortController();
    pending.current = controller;
    setState({ kind: "checking" });
    try {
      const prepared = await prepareImport(
        githubSource(fetch, official?.source),
        library,
        official
          ? `https://github.com/${official.source.owner}/${official.source.repository}`
          : address,
        controller.signal,
        official
          ? (inspection) => verifyCatalogEntry(official, inspection)
          : undefined,
      );
      if (!controller.signal.aborted) setState({ kind: "preview", prepared });
    } catch (error) {
      if (!controller.signal.aborted)
        setState(
          errorState(
            error,
            "Não foi possível preparar o conteúdo. Verifique o armazenamento local e tente novamente.",
          ),
        );
    } finally {
      if (pending.current === controller) pending.current = null;
    }
  }

  async function save(prepared: PreparedImport) {
    setState({ kind: "saving", prepared });
    try {
      const result = await library.save(prepared);
      const message =
        result === "restored"
          ? "Conteúdo readicionado à biblioteca."
          : result === "existing"
            ? "Esta revisão já está na sua biblioteca."
            : "Conteúdo adicionado à biblioteca.";
      setState({ kind: "done", message });
    } catch (error) {
      setState(
        errorState(
          error,
          "Não foi possível salvar o conteúdo no navegador. Tente novamente.",
        ),
      );
    }
  }

  return (
    <div className={styles.panel}>
      <form className={styles.form} onSubmit={check}>
        {!official && (
          <>
            <label htmlFor="source-url">URL do repositório</label>
            <input
              id="source-url"
              type="url"
              required
              autoCapitalize="none"
              spellCheck={false}
              placeholder="https://github.com/autor/curso"
              value={address}
              disabled={busy}
              onChange={(event) => {
                setAddress(event.target.value);
                setState({ kind: "idle" });
              }}
            />
          </>
        )}
        <div className={styles.actions}>
          <button type="submit" disabled={busy}>
            {official ? "Verificar curso recomendado" : "Verificar conteúdo"}
          </button>
          {state.kind === "checking" && (
            <button
              type="button"
              className={styles.secondary}
              onClick={() => {
                pending.current?.abort();
                pending.current = null;
                setState({ kind: "idle" });
              }}
            >
              Cancelar verificação
            </button>
          )}
        </div>
      </form>
      {state.kind === "checking" && (
        <p role="status">Verificando o repositório e os arquivos do curso…</p>
      )}
      {state.kind === "error" && (
        <div className={styles.error} role="alert">
          <p>{state.message}</p>
          {state.detail && (
            <details>
              <summary>Detalhes</summary>
              <p>{state.detail}</p>
            </details>
          )}
        </div>
      )}
      {(state.kind === "preview" || state.kind === "saving") && (
        <section className={styles.preview} aria-labelledby="import-preview">
          <h2 id="import-preview" ref={preview} tabIndex={-1}>
            {state.prepared.inspection.title}
          </h2>
          <p>{state.prepared.inspection.description}</p>
          <p className={styles.meta}>
            {state.prepared.inspection.authors
              .map(({ name }) => name)
              .join(", ")}{" "}
            · {state.prepared.inspection.language} ·{" "}
            {state.prepared.inspection.license}
          </p>
          <dl className={styles.facts}>
            <div>
              <dt>Origem</dt>
              <dd>
                {state.prepared.inspection.snapshot.owner}/
                {state.prepared.inspection.snapshot.repository}
              </dd>
            </div>
            <div>
              <dt>Versão</dt>
              <dd>{state.prepared.inspection.contentVersion}</dd>
            </div>
            <div>
              <dt>Revisão</dt>
              <dd>
                <code>
                  {state.prepared.inspection.snapshot.sha.slice(0, 12)}
                </code>
              </dd>
            </div>
          </dl>
          <ul className={styles.courses}>
            {state.prepared.inspection.courses.map((course) => (
              <li key={course.id}>
                <span>{course.title}</span>
                <small>
                  {course.lessons} {course.lessons === 1 ? "aula" : "aulas"}
                </small>
              </li>
            ))}
          </ul>
          {notices[state.prepared.status] && (
            <p role="status">{notices[state.prepared.status]}</p>
          )}
          {state.prepared.status === "active" ? (
            <Link to="/biblioteca">Abrir biblioteca</Link>
          ) : (
            state.prepared.status !== "conflict" && (
              <button
                type="button"
                disabled={state.kind === "saving"}
                onClick={() => void save(state.prepared)}
              >
                {state.kind === "saving"
                  ? "Salvando…"
                  : state.prepared.status === "removed"
                    ? "Readicionar à biblioteca"
                    : "Adicionar à biblioteca"}
              </button>
            )
          )}
        </section>
      )}
      {state.kind === "done" && (
        <div className={styles.success}>
          <p role="status">{state.message}</p>
          <Link to="/biblioteca">Abrir biblioteca</Link>
        </div>
      )}
    </div>
  );
}
