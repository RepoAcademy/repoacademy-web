import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { BackupError, maximumBackupBytes } from "../backup/backup-contract";
import { createBackup } from "../backup/backup-store";
import { ContentError } from "../content/contracts";
import {
  clearDownloadedCache,
  observeCacheSize,
} from "../library/content-cache";
import styles from "../library/study.module.css";

const mib = new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 2 });
const formatSize = (bytes: number) =>
  `${mib.format(bytes / (1024 * 1024))} MiB`;

export default function StoragePage() {
  const [estimate, setEstimate] = useState<StorageEstimate>();
  const [cacheBytes, setCacheBytes] = useState<number>();
  const [cacheFailed, setCacheFailed] = useState(false);
  const [persisted, setPersisted] = useState<boolean>();
  const [backupBytes, setBackupBytes] = useState<number>();
  const [action, setAction] = useState<"cache" | "persist" | "measure">();
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const subscription = observeCacheSize().subscribe({
      next: setCacheBytes,
      error: () => setCacheFailed(true),
    });
    void navigator.storage
      ?.estimate?.()
      .then(setEstimate)
      .catch(() => undefined);
    void navigator.storage
      ?.persisted?.()
      .then(setPersisted)
      .catch(() => undefined);
    return () => subscription.unsubscribe();
  }, []);

  async function run(kind: NonNullable<typeof action>) {
    if (busy.current) return;
    busy.current = true;
    setAction(kind);
    setError("");
    setStatus("");
    try {
      switch (kind) {
        case "cache":
          await clearDownloadedCache();
          dialog.current?.close();
          setStatus(
            "Cache limpo. Seus dados de estudo e tema foram preservados.",
          );
          break;
        case "persist":
          setPersisted(await navigator.storage.persist());
          break;
        case "measure":
          setBackupBytes((await createBackup()).blob.size);
          break;
      }
    } catch (failure) {
      if (kind === "cache") dialog.current?.close();
      setError(
        failure instanceof ContentError || failure instanceof BackupError
          ? failure.message
          : "Não foi possível concluir a operação de armazenamento.",
      );
    } finally {
      busy.current = false;
      setAction(undefined);
    }
  }

  return (
    <section className={styles.study}>
      <p>
        <Link to="/configuracoes">Voltar às configurações</Link>
      </p>
      <h1>Armazenamento e cache</h1>
      <dl>
        <dt>Uso estimado neste endereço</dt>
        <dd>
          {estimate?.usage === undefined
            ? "Indisponível"
            : formatSize(estimate.usage)}
        </dd>
        <dt>Limite estimado pelo navegador</dt>
        <dd>
          {estimate?.quota === undefined
            ? "Indisponível"
            : formatSize(estimate.quota)}
        </dd>
        <dt>Materiais de estudo em cache</dt>
        <dd>
          {cacheFailed || cacheBytes === undefined
            ? "Indisponível"
            : formatSize(cacheBytes)}
        </dd>
        <dt>Persistência do armazenamento</dt>
        <dd>
          {persisted === true
            ? "Concedida pelo navegador"
            : persisted === false
              ? "Não concedida"
              : "Indisponível"}
        </dd>
      </dl>
      {typeof navigator.storage?.persist === "function" &&
        persisted !== true && (
          <p>
            <button
              type="button"
              disabled={Boolean(action)}
              onClick={() => void run("persist")}
            >
              Solicitar persistência
            </button>
          </p>
        )}
      <p>
        A persistência reduz a chance de limpeza automática. Guarde um backup
        para recuperar o histórico em outro navegador.
      </p>
      <p>
        <button
          type="button"
          disabled={Boolean(action)}
          onClick={() => void run("measure")}
        >
          Medir tamanho do backup
        </button>
      </p>
      {backupBytes !== undefined && (
        <>
          <p>Tamanho medido do backup: {formatSize(backupBytes)} de 50 MiB.</p>
          {backupBytes > maximumBackupBytes * 0.85 ? (
            <p role="alert">
              O histórico está próximo do limite de exportação.
            </p>
          ) : (
            backupBytes > maximumBackupBytes * 0.7 && (
              <p>Considere exportar o histórico em breve.</p>
            )
          )}
        </>
      )}
      <section className={styles.section} aria-labelledby="clear-cache">
        <h2 id="clear-cache">Limpar cache</h2>
        <p>
          Remove as cópias locais dos materiais e do catálogo. Os arquivos
          poderão ser baixados novamente a partir da origem.
        </p>
        <button
          type="button"
          className={styles.action}
          disabled={Boolean(action)}
          onClick={() => dialog.current?.showModal()}
        >
          Limpar cache
        </button>
      </section>
      {status && <p role="status">{status}</p>}
      {error && <p role="alert">{error}</p>}
      <dialog
        ref={dialog}
        role="alertdialog"
        aria-labelledby="cache-confirmation"
        onCancel={(event) => {
          if (busy.current) event.preventDefault();
        }}
      >
        <h2 id="cache-confirmation">Limpar o cache deste navegador?</h2>
        <p>Biblioteca, histórico, XP e tema serão preservados.</p>
        <div className={styles.sequence}>
          <button
            type="button"
            autoFocus
            disabled={Boolean(action)}
            onClick={() => dialog.current?.close()}
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={Boolean(action)}
            onClick={() => void run("cache")}
          >
            Confirmar limpeza
          </button>
        </div>
      </dialog>
    </section>
  );
}
