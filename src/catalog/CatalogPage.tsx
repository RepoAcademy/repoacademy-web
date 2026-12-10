import { lazy, Suspense, useEffect, useEffectEvent, useState } from "react";
import { Link, useParams } from "react-router";
import type { LibraryItem } from "../library/contracts";
import { library } from "../library/indexed-library";
import styles from "../library/library.module.css";
import {
  catalogCheckInterval,
  readCatalogCache,
  refreshCatalog,
} from "./catalog";
import type { CatalogCache, CatalogEntry } from "./contracts";
import { entryPath } from "./contracts";

const ImportFlow = lazy(async () => ({
  default: (await import("../library/ImportPage")).ImportFlow,
}));
const order = new Intl.Collator("pt-BR");
const dateTime = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
});
const difficulty = {
  beginner: "Iniciante",
  intermediate: "Intermediário",
  advanced: "Avançado",
};

function EntryMetadata({ entry }: { entry: CatalogEntry }) {
  return (
    <p className={styles.meta}>
      {[
        entry.authors.map((author) => author.name).join(", "),
        entry.language,
        entry.difficulty && difficulty[entry.difficulty],
        `Versão ${entry.contentVersion}`,
      ]
        .filter(Boolean)
        .join(" · ")}
    </p>
  );
}

function EntryDetails({
  entry,
  catalogRevision,
}: {
  entry: CatalogEntry;
  catalogRevision: string;
}) {
  return (
    <section className={styles.screen}>
      <header className={styles.intro}>
        <Link to="/explorar">Voltar ao catálogo</Link>
        <h1>{entry.title}</h1>
        <p>{entry.description}</p>
        <EntryMetadata entry={entry} />
        {entry.objectives?.length ? (
          <div>
            <h2>Objetivos</h2>
            <ul>
              {entry.objectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </div>
        ) : null}
        {entry.prerequisites?.length ? (
          <div>
            <h2>Pré-requisitos</h2>
            <ul>
              {entry.prerequisites.map((prerequisite, index) => (
                <li key={index}>{prerequisite}</li>
              ))}
            </ul>
          </div>
        ) : null}
        <dl className={styles.facts}>
          <div>
            <dt>Repositório</dt>
            <dd>
              {entry.source.owner}/{entry.source.repository}
            </dd>
          </div>
          <div>
            <dt>Licença</dt>
            <dd>{entry.license}</dd>
          </div>
        </dl>
        <details>
          <summary>Revisão recomendada</summary>
          <p>
            Commit{" "}
            <code className={styles.revision}>{entry.source.commitSha}</code>
          </p>
          <p>
            RACS {entry.schemaVersion} · Curadoria em{" "}
            {dateTime.format(Date.parse(entry.reviewedAt))}
          </p>
        </details>
      </header>
      <Suspense fallback={<p role="status">Carregando importação…</p>}>
        <ImportFlow
          key={`${catalogRevision}:${entryPath(entry)}`}
          official={entry}
        />
      </Suspense>
    </section>
  );
}

export default function CatalogPage() {
  const { provider, repositoryId, contentId } = useParams();
  const [cache, setCache] = useState<CatalogCache>();
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [items, setItems] = useState<LibraryItem[]>([]);
  const getCurrentCache = useEffectEvent(() => cache);

  useEffect(() => library.observe(setItems, () => setItems([])), []);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    async function load() {
      try {
        const stored = (await readCatalogCache()) ?? getCurrentCache();
        signal.throwIfAborted();
        if (stored) setCache(stored);
        if (
          !stored ||
          refresh ||
          Date.now() - stored.lastCheckedAt >= catalogCheckInterval
        ) {
          const next = await refreshCatalog(stored, signal);
          signal.throwIfAborted();
          setCache(next);
        }
      } catch {
        if (!signal.aborted) setError(true);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }
    void load();
    return () => controller.abort();
  }, [refresh]);

  function update() {
    setLoading(true);
    setError(false);
    setRefresh((value) => value + 1);
  }

  const entries = cache?.payload.entries ?? [];
  const statuses = new Map(
    items.map(({ entry }) => [entry.snapshotKey, entry.status]),
  );
  const entry = entries.find(
    ({ source, contentId: id }) =>
      provider === source.provider &&
      repositoryId === source.repositoryId &&
      contentId === id,
  );
  const status = (
    <>
      {loading && <p role="status">Consultando o catálogo…</p>}
      {cache?.failed && (
        <p role="status">
          A última consulta falhou. Exibindo o último catálogo validado.
        </p>
      )}
      {error && (
        <p role="alert">Não foi possível consultar o catálogo oficial.</p>
      )}
      {cache && (
        <p className={styles.meta}>
          Validado em {dateTime.format(cache.validatedAt)} · Última consulta em{" "}
          {dateTime.format(cache.lastCheckedAt)}
        </p>
      )}
      <button
        type="button"
        className={styles.secondary}
        onClick={update}
        disabled={loading}
      >
        Atualizar catálogo
      </button>
    </>
  );

  if (entry && cache) {
    return (
      <>
        <EntryDetails entry={entry} catalogRevision={cache.sourceCommitSha} />
        {cache.failed && (
          <p role="status">
            Exibindo a recomendação do último catálogo validado.
          </p>
        )}
      </>
    );
  }

  const sortedEntries = [...entries].sort(
    (a, b) =>
      order.compare(a.title, b.title) ||
      order.compare(entryPath(a), entryPath(b)),
  );
  return (
    <section className={styles.screen}>
      <header className={styles.intro}>
        <h1>{provider ? "Curso recomendado" : "Explorar"}</h1>
        <p>Encontre cursos recomendados pelo RepoAcademy.</p>
        {provider && (
          <p>
            <Link to="/explorar">Voltar ao catálogo</Link>
          </p>
        )}
        <Link to="/explorar/importar">Importar de outro repositório</Link>
      </header>
      <div className={styles.panel}>
        <h2>Catálogo oficial</h2>
        {status}
        {provider ? (
          cache && <p>Este curso não consta no catálogo disponível.</p>
        ) : cache && !entries.length ? (
          <p>O catálogo ainda não tem cursos recomendados.</p>
        ) : (
          <ul className={styles.catalog}>
            {sortedEntries.map((course) => {
              const { provider, repositoryId, commitSha } = course.source;
              const status = statuses.get(
                JSON.stringify([
                  provider,
                  repositoryId,
                  course.contentId,
                  commitSha,
                ]),
              );
              return (
                <li key={entryPath(course)} className={styles.item}>
                  <h3>
                    <Link to={entryPath(course)}>{course.title}</Link>
                  </h3>
                  <p>{course.description}</p>
                  <EntryMetadata entry={course} />
                  {status && (
                    <p className={styles.meta}>
                      {status === "active"
                        ? "Na sua biblioteca"
                        : "Removido da biblioteca"}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
