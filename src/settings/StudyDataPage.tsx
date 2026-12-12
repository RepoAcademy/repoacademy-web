import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { BackupError } from "../backup/backup-contract";
import { deleteStudyData, readDataInventory } from "../backup/backup-store";
import styles from "../library/study.module.css";

export default function StudyDataPage() {
  const [preview, setPreview] =
    useState<Awaited<ReturnType<typeof readDataInventory>>>();
  const [working, setWorking] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (open && !working) cancel.current?.focus();
  }, [open, working]);

  async function confirm(remove = false) {
    if (busy.current) return;
    busy.current = true;
    setWorking(true);
    setError("");
    setStatus("");
    try {
      if (remove && preview) {
        await deleteStudyData(preview.version);
        dialog.current?.close();
        setPreview(undefined);
        setStatus("Dados de estudo excluídos deste navegador.");
      } else {
        setPreview(await readDataInventory());
        dialog.current?.showModal();
        setOpen(true);
      }
    } catch (failure) {
      if (failure instanceof BackupError && failure.code === "RABF-CONFLICT") {
        try {
          setPreview(await readDataInventory());
          setError(
            "Os dados locais mudaram. Confira os valores atualizados e confirme novamente.",
          );
        } catch {
          dialog.current?.close();
          setError("Não foi possível atualizar os dados para confirmação.");
        }
      } else {
        dialog.current?.close();
        setError("Não foi possível concluir a operação com os dados locais.");
      }
    } finally {
      busy.current = false;
      setWorking(false);
    }
  }

  return (
    <section className={styles.study}>
      <p>
        <Link to="/configuracoes">Voltar às configurações</Link>
      </p>
      <h1>Dados de estudo</h1>
      <p>
        A exclusão remove os conteúdos da biblioteca, o progresso e as posições,
        os questionários, os cartões e as revisões, o XP e as preferências de
        estudo.
      </p>
      <p>
        O tema e o cache do navegador serão preservados. A recuperação exige um
        backup compatível.
      </p>
      <p>
        <Link to="/configuracoes/backup">
          Exportar um backup antes de excluir
        </Link>
      </p>
      <button
        type="button"
        className={styles.action}
        ref={trigger}
        disabled={working}
        onClick={() => void confirm()}
      >
        Excluir dados de estudo
      </button>
      {status && <p role="status">{status}</p>}
      {error && !open && <p role="alert">{error}</p>}
      <dialog
        ref={dialog}
        role="alertdialog"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
        }}
        aria-labelledby="delete-confirmation"
        onCancel={(event) => {
          if (busy.current) event.preventDefault();
        }}
      >
        <h2 id="delete-confirmation">Excluir todos os dados de estudo?</h2>
        {preview && (
          <p>
            {preview.summary.active} conteúdos ativos ·{" "}
            {preview.summary.completed} aulas concluídas ·{" "}
            {preview.summary.attempts} respostas · {preview.summary.cards}{" "}
            cartões · {preview.summary.reviews} avaliações ·{" "}
            {preview.summary.xp} XP
          </p>
        )}
        {error && open && <p role="alert">{error}</p>}
        <div className={styles.sequence}>
          <button
            type="button"
            ref={cancel}
            disabled={working}
            onClick={() => {
              dialog.current?.close();
              setError("");
            }}
          >
            Cancelar
          </button>
          <button
            type="button"
            disabled={working}
            onClick={() => void confirm(true)}
          >
            Confirmar exclusão
          </button>
        </div>
      </dialog>
    </section>
  );
}
