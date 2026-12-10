import { lazy, StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router";
import styles from "./app.module.css";
import { snapshotRoute } from "./library/study-routes";

const ImportPage = lazy(() => import("./library/ImportPage"));
const CatalogPage = lazy(() => import("./catalog/CatalogPage"));
const LibraryPage = lazy(() => import("./library/LibraryPage"));
const StudyPage = lazy(() => import("./library/StudyPage"));

function App() {
  return (
    <>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <div className={styles.shell}>
          <Link to="/" className={styles.brand}>
            RepoAcademy
          </Link>
          <nav aria-label="Navegação principal">
            <NavLink to="/explorar" end>
              Explorar
            </NavLink>
            <NavLink to="/biblioteca">Biblioteca</NavLink>
            <NavLink to="/explorar/importar">Importar</NavLink>
          </nav>
        </div>
      </header>
      <main id="conteudo" className={styles.content} tabIndex={-1}>
        <Suspense fallback={<p role="status">Carregando…</p>}>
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
            <Route path="/explorar/importar" element={<ImportPage />} />
            <Route path="/explorar" element={<CatalogPage />} />
            <Route
              path="/explorar/:provider/:repositoryId/:contentId"
              element={<CatalogPage />}
            />
            <Route path="/biblioteca" element={<LibraryPage />} />
            <Route path={snapshotRoute} element={<StudyPage />} />
            <Route
              path={`${snapshotRoute}/cursos/:courseId`}
              element={<StudyPage />}
            />
            <Route
              path={`${snapshotRoute}/cursos/:courseId/aulas/:lessonId`}
              element={<StudyPage />}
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
        </Suspense>
      </main>
    </>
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
