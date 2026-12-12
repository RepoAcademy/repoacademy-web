import { useEffect, useState } from "react";
import { Link } from "react-router";
import styles from "../library/study.module.css";
import { applyTheme, readTheme, themeKey } from "./device-theme";
import type { Theme } from "./device-theme";

export default function SettingsPage() {
  const [theme, setTheme] = useState(readTheme);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    function sync(event: StorageEvent) {
      if (event.key === themeKey || event.key === null) setTheme(readTheme());
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  function change(next: Theme) {
    setTheme(next);
    applyTheme(next);
    try {
      localStorage.setItem(themeKey, JSON.stringify({ theme: next }));
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }

  return (
    <section className={styles.study}>
      <h1>Configurações</h1>
      <label htmlFor="device-theme">Tema visual</label>{" "}
      <select
        id="device-theme"
        value={theme}
        onChange={(event) => change(event.target.value as Theme)}
      >
        <option value="system">Do sistema</option>
        <option value="light">Claro</option>
        <option value="dark">Escuro</option>
      </select>
      {failed && (
        <p role="alert">
          O tema foi aplicado nesta aba, mas não pôde ser salvo.
        </p>
      )}
      <p>
        O histórico fica neste navegador e neste endereço. A aplicação não
        sincroniza seus dados entre dispositivos.
      </p>
      <ul>
        <li>
          <Link to="/configuracoes/backup">Backup dos estudos</Link>
        </li>
        <li>
          <Link to="/configuracoes/armazenamento">Armazenamento e cache</Link>
        </li>
        <li>
          <Link to="/configuracoes/dados">Dados de estudo</Link>
        </li>
        <li>
          <Link to="/privacidade">Privacidade</Link>
        </li>
      </ul>
    </section>
  );
}
