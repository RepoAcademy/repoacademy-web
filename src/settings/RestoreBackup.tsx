import { useRef, useState } from "react";
import { BackupError } from "../backup/backup-contract";
import {
  prepareRestore,
  readDataInventory,
  replaceWithBackup,
} from "../backup/backup-store";
import type { RestorePlan } from "../backup/backup-store";
import styles from "../library/study.module.css";

const fields = [
  ["active", "Conteúdos ativos"],
  ["completed", "Aulas concluídas"],
  ["attempts", "Respostas confirmadas"],
  ["cards", "Cartões estudados"],
  ["reviews", "Avaliações de cartões"],
  ["xp", "XP acumulado"],
] as const;

export function RestoreBackup() {
  const [plan, setPlan] = useState<RestorePlan>();
  const [phase, setPhase] = useState<"validating" | "restoring">();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const busy = useRef(false);
  const picker = useRef<HTMLInputElement>(null);

  function reset() {
    setPlan(undefined);
    if (picker.current) picker.current.value = "";
  }

  async function select(file: File) {
    if (busy.current) return;
    busy.current = true;
    setPhase("validating");
    setPlan(undefined);
    setError("");
    setSuccess(false);
    try {
      setPlan(await prepareRestore(file));
    } catch (failure) {
      setError(message(failure, "Não foi possível preparar a restauração."));
      reset();
    } finally {
      busy.current = false;
      setPhase(undefined);
    }
  }

  async function restore() {
    if (busy.current || !plan) return;
    busy.current = true;
    setPhase("restoring");
    setError("");
    try {
      await replaceWithBackup(plan);
      reset();
      setSuccess(true);
    } catch (failure) {
      if (failure instanceof BackupError && failure.code === "RABF-CONFLICT") {
        try {
          setPlan({ ...plan, ...(await readDataInventory()) });
        } catch {
          reset();
        }
      }
      setError(
        message(
          failure,
          "Não foi possível restaurar o backup. A transação foi revertida.",
        ),
      );
    } finally {
      busy.current = false;
      setPhase(undefined);
    }
  }

  return (
    <section className={styles.section} aria-labelledby="backup-restore">
      <h2 id="backup-restore">Restaurar backup</h2>
      <p>
        O arquivo será validado neste navegador. Exporte o histórico atual acima
        se quiser guardar uma cópia antes de restaurar.
      </p>
      <label htmlFor="backup-file">Selecionar arquivo de backup</label>{" "}
      <input
        id="backup-file"
        ref={picker}
        type="file"
        accept=".json,application/json"
        disabled={Boolean(phase)}
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) void select(file);
          else reset();
        }}
      />
      {phase === "validating" && <p role="status">Validando o arquivo…</p>}
      {phase === "restoring" && <p role="status">Restaurando os dados…</p>}
      {error && <p role="alert">{error}</p>}
      {success && (
        <p role="status">
          Backup restaurado. Alguns materiais podem precisar ser recuperados na
          biblioteca.
        </p>
      )}
      {plan && (
        <>
          <h3>Prévia da restauração</h3>
          <p>
            {plan.filename} ·{" "}
            {new Date(plan.backup.exportedAt).toLocaleString("pt-BR")}
          </p>
          <p>
            Formato RABF {plan.backup.formatVersion} · Aplicação{" "}
            {plan.backup.applicationVersion}
          </p>
          <table>
            <caption>Dados de estudo antes e após a restauração</caption>
            <thead>
              <tr>
                <th scope="col">Indicador</th>
                <th scope="col">Atual</th>
                <th scope="col">Backup</th>
              </tr>
            </thead>
            <tbody>
              {fields.map(([key, label]) => (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  <td>{plan.summary[key]}</td>
                  <td>{plan.incoming[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Restaurar substitui todo o histórico local pelo conteúdo do arquivo.
            Atividades posteriores à exportação poderão ser perdidas.
          </p>
          {plan.backup.data.libraryEntries.length === 0 && (
            <p>
              Este backup está vazio. A restauração removerá o histórico atual.
            </p>
          )}
          <div className={styles.sequence}>
            <button
              type="button"
              disabled={Boolean(phase)}
              onClick={() => {
                reset();
                setError("");
                picker.current?.focus();
              }}
            >
              Cancelar
            </button>
            <button
              type="button"
              className={styles.action}
              disabled={Boolean(phase)}
              onClick={() => void restore()}
            >
              Confirmar substituição
            </button>
          </div>
        </>
      )}
    </section>
  );
}

function message(failure: unknown, fallback: string) {
  return failure instanceof BackupError ? failure.message : fallback;
}
