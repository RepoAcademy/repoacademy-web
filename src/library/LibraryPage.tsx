import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ContentError } from "../content/contracts";
import type { LibraryItem } from "./contracts";
import { library } from "./indexed-library";
import { snapshotPath } from "./study-routes";
import styles from "./library.module.css";

export default function LibraryPage() {
  const [items, setItems] = useState<LibraryItem[] | null>(null);
  const [readFailed, setReadFailed] = useState(false);
  const [selected, setSelected] = useState<LibraryItem | null>(null);
  const [writing, setWriting] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => library.observe(setItems, () => setReadFailed(true)), []);

  async function remove(item: LibraryItem) {
    setWriting(true);
    setError("");
    setStatus("");
    try {
      await library.remove(item.entry, item.generation);
      setSelected(null);
      setStatus("Conteúdo removido da biblioteca.");
    } catch (error) {
      setSelected(null);
      setError(
        error instanceof ContentError
          ? error.message
          : "Não foi possível remover o conteúdo.",
      );
    } finally {
      setWriting(false);
    }
  }

  const active = items?.filter(({ entry }) => entry.status === "active");
  const removed = items?.filter(({ entry }) => entry.status === "removed");

  return (
    <section className={styles.screen}>
      <header className={styles.intro}>
        <h1>Biblioteca</h1>
        <p>Consulte os conteúdos salvos neste navegador.</p>
        <Link to="/explorar/importar">Importar conteúdo</Link>
      </header>
      <div className={styles.panel}>
        {readFailed ? (
          <p className={styles.error} role="alert">
            Não foi possível ler a biblioteca local.
          </p>
        ) : (
          items === null && <p role="status">Carregando biblioteca…</p>
        )}
        {error && (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        )}
        {status && (
          <p role="status" className={styles.success}>
            {status}
          </p>
        )}
        {active?.length === 0 && <p>Sua biblioteca está vazia.</p>}
        {active && active.length > 0 && (
          <ul className={styles.catalog} aria-label="Conteúdos ativos">
            {active.map((item) => (
              <li key={item.entry.snapshotKey} className={styles.item}>
                <h2>
                  <Link to={snapshotPath(item.reference)}>
                    {item.reference.title}
                  </Link>
                </h2>
                <p>{item.reference.description}</p>
                <p className={styles.meta}>
                  {item.reference.owner}/{item.reference.repository} · Versão{" "}
                  {item.reference.contentVersion} ·{" "}
                  <code>{item.reference.commitSha.slice(0, 12)}</code>
                </p>
                {selected?.entry.snapshotKey === item.entry.snapshotKey ? (
                  <div>
                    <p>Remover esta versão da biblioteca?</p>
                    <div className={styles.actions}>
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={writing}
                        onClick={() => void remove(selected)}
                      >
                        Confirmar remoção
                      </button>
                      <button
                        type="button"
                        className={styles.secondary}
                        disabled={writing}
                        onClick={() => setSelected(null)}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className={styles.secondary}
                    disabled={writing}
                    onClick={() => setSelected(item)}
                  >
                    Remover da biblioteca
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
        {removed && removed.length > 0 && (
          <details className={styles.removed}>
            <summary>Conteúdos removidos ({removed.length})</summary>
            <ul className={styles.courses}>
              {removed.map(({ reference, entry }) => (
                <li key={entry.snapshotKey}>
                  <span>{reference.title}</span>
                  <small>Versão {reference.contentVersion}</small>
                </li>
              ))}
            </ul>
            <Link to="/explorar/importar">
              Verificar repositório para readicionar
            </Link>
          </details>
        )}
      </div>
    </section>
  );
}
