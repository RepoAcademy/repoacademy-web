import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { BackupError } from "../backup/backup-contract";
import {
  createBackup,
  noteBackupExport,
  readLastBackupExport,
} from "../backup/backup-store";
import styles from "../library/study.module.css";
import { RestoreBackup } from "./RestoreBackup";

export function BackupDownload() {
  const busy = useRef(false);
  const [working, setWorking] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [lastExport, setLastExport] = useState<number>();
  useEffect(() => {
    void readLastBackupExport()
      .then(setLastExport)
      .catch(() => undefined);
  }, []);

  async function download() {
    if (busy.current) return;
    busy.current = true;
    setWorking(true);
    setStatus("");
    setError("");
    try {
      const { blob, filename, exportedAt } = await createBackup();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 30_000);
      const size = new Intl.NumberFormat("pt-BR", {
        maximumFractionDigits: 1,
      }).format(blob.size / 1024);
      setStatus(
        `Arquivo disponibilizado para download. ${filename} · ${size} KiB.`,
      );
      setLastExport(exportedAt);
      void noteBackupExport(exportedAt).catch(() => undefined);
    } catch (failure) {
      setError(
        failure instanceof BackupError
          ? failure.message
          : "Não foi possível exportar os dados locais. Tente novamente.",
      );
    } finally {
      busy.current = false;
      setWorking(false);
    }
  }

  return (
    <>
      <p>
        O arquivo JSON contém seu histórico de estudos em texto legível.
        Guarde-o em um local seguro.
      </p>
      <button
        type="button"
        className={styles.action}
        onClick={() => void download()}
        disabled={working}
      >
        Exportar backup
      </button>
      {working && <p role="status">Preparando backup…</p>}
      {status && <p role="status">{status}</p>}
      {lastExport !== undefined && (
        <p>
          Última exportação disponibilizada em{" "}
          {new Date(lastExport).toLocaleString("pt-BR")}.
        </p>
      )}
      {error && <p role="alert">{error}</p>}
    </>
  );
}

export default function BackupPage() {
  return (
    <section className={styles.study}>
      <p>
        <Link to="/configuracoes">Voltar às configurações</Link>
      </p>
      <h1>Backup dos estudos</h1>
      <section className={styles.section} aria-labelledby="backup-export">
        <h2 id="backup-export">Exportar dados</h2>
        <BackupDownload />
      </section>
      <RestoreBackup />
    </section>
  );
}
