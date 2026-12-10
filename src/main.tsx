import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router";
import styles from "./app.module.css";

function App() {
  return (
    <main className={styles.content}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <h1>RepoAcademy</h1>
              <p>Aprendizagem guiada a partir de repositórios abertos.</p>
              <Link to="/sobre">Sobre o projeto</Link>
            </>
          }
        />
        <Route
          path="/sobre"
          element={
            <>
              <h1>Sobre o RepoAcademy</h1>
              <p>
                Uma plataforma de estudo com conteúdo aberto e acesso sem
                cadastro.
              </p>
              <Link to="/">Voltar ao início</Link>
            </>
          }
        />
        <Route
          path="*"
          element={
            <>
              <h1>Página não encontrada</h1>
              <Link to="/">Voltar ao início</Link>
            </>
          }
        />
      </Routes>
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Elemento raiz da aplicação ausente.");

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
