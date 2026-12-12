import { lazy, StrictMode, Suspense } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes } from "react-router";
import { version as applicationVersion } from "../package.json";
import styles from "./app.module.css";
import { applyTheme, readTheme, themeKey } from "./settings/device-theme";
import { useStudyCacheLock } from "./library/cache-in-use";
import { snapshotRoute } from "./library/study-routes";

const ImportPage = lazy(() => import("./library/ImportPage"));
const DashboardPage = lazy(() => import("./dashboard/DashboardPage"));
const CatalogPage = lazy(() => import("./catalog/CatalogPage"));
const LibraryPage = lazy(() => import("./library/LibraryPage"));
const QuizPage = lazy(() => import("./library/QuizPage"));
const ReviewPage = lazy(() => import("./review/ReviewPage"));
const StudyPage = lazy(() => import("./library/StudyPage"));

const PrivacyPage = lazy(() => import("./settings/PrivacyPage"));
const BackupPage = lazy(() => import("./settings/BackupPage"));
const StoragePage = lazy(() => import("./settings/StoragePage"));
const StudyDataPage = lazy(() => import("./settings/StudyDataPage"));
const SettingsPage = lazy(() => import("./settings/SettingsPage"));

function VersionLabel() {
  return (
    <p>
      {applicationVersion.includes("-beta.") ? "Beta" : "Versão"} · v
      {applicationVersion}
    </p>
  );
}

function StudyCacheInUse({ children }: { children: ReactNode }) {
  const ready = useStudyCacheLock();
  return ready ? children : <p role="status">Preparando arquivos de estudo…</p>;
}

function App() {
  return (
    <>
      <a href="#conteudo" className={styles.skip}>
        Ir para o conteúdo
      </a>
      <header className={styles.header}>
        <div className={styles.shell}>
          <Link to="/" className={styles.brand}>
            <img src="/assets/repoacademy.svg" alt="" width="40" height="40" />
            RepoAcademy
          </Link>
          <nav aria-label="Navegação principal">
            <NavLink to="/dashboard">Meu aprendizado</NavLink>
            <NavLink to="/explorar" end>
              Explorar
            </NavLink>
            <NavLink to="/biblioteca">Biblioteca</NavLink>
            <NavLink to="/explorar/importar">Importar</NavLink>
            <NavLink to="/revisoes">Revisões</NavLink>
            <NavLink to="/configuracoes">Configurações</NavLink>
          </nav>
        </div>
      </header>
      <main id="conteudo" className={styles.content} tabIndex={-1}>
        <Suspense fallback={<p role="status">Carregando…</p>}>
          <Routes>
            <Route
              path="/"
              element={
                <div className={styles.home}>
                  <section className={styles.hero} aria-labelledby="home-title">
                    <h1 id="home-title">RepoAcademy</h1>
                    <p className={styles.heroLead}>
                      Aprenda com repositórios abertos. Pratique e revise no seu
                      ritmo, sem cadastro.
                    </p>
                    <div className={styles.heroActions}>
                      <Link className={styles.primaryAction} to="/dashboard">
                        Começar a estudar
                      </Link>
                      <Link className={styles.secondaryAction} to="/explorar">
                        Explorar conteúdos
                      </Link>
                    </div>
                    <div className={styles.projectDetails}>
                      <VersionLabel />
                      <Link to="/sobre">Sobre o projeto</Link>
                    </div>
                  </section>
                  <section
                    className={styles.cycle}
                    aria-labelledby="home-cycle"
                  >
                    <h2 id="home-cycle">Ciclo de aprendizagem</h2>
                    <ol>
                      <li>Aprenda com aulas guiadas</li>
                      <li>Pratique com exercícios</li>
                      <li>Recorde com flashcards</li>
                      <li>Revise no momento certo</li>
                    </ol>
                  </section>
                </div>
              }
            />
            <Route path="/explorar/importar" element={<ImportPage />} />
            <Route path="/explorar" element={<CatalogPage />} />
            <Route
              path="/explorar/:provider/:repositoryId/:contentId"
              element={<CatalogPage />}
            />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/revisoes" element={<ReviewPage />} />
            <Route
              path="/revisoes/estudar"
              element={
                <StudyCacheInUse>
                  <ReviewPage study />
                </StudyCacheInUse>
              }
            />
            <Route path="/configuracoes/backup" element={<BackupPage />} />
            <Route
              path="/configuracoes/armazenamento"
              element={<StoragePage />}
            />
            <Route path="/configuracoes/dados" element={<StudyDataPage />} />
            <Route path="/configuracoes" element={<SettingsPage />} />
            <Route path="/biblioteca" element={<LibraryPage />} />
            <Route
              path={snapshotRoute}
              element={
                <StudyCacheInUse>
                  <StudyPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path={`${snapshotRoute}/trilhas/:trailId`}
              element={
                <StudyCacheInUse>
                  <StudyPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path={`${snapshotRoute}/cursos/:courseId`}
              element={
                <StudyCacheInUse>
                  <StudyPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path={`${snapshotRoute}/cursos/:courseId/aulas/:lessonId`}
              element={
                <StudyCacheInUse>
                  <StudyPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path={`${snapshotRoute}/cursos/:courseId/aulas/:lessonId/atividades/:activityId`}
              element={
                <StudyCacheInUse>
                  <StudyPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path={`${snapshotRoute}/cursos/:courseId/aulas/:lessonId/flashcards`}
              element={
                <StudyCacheInUse>
                  <StudyPage flashcards />
                </StudyCacheInUse>
              }
            />
            <Route
              path="/questionarios/:sessionId"
              element={
                <StudyCacheInUse>
                  <QuizPage />
                </StudyCacheInUse>
              }
            />
            <Route
              path="/questionarios/:sessionId/resultado"
              element={
                <StudyCacheInUse>
                  <QuizPage resultPage />
                </StudyCacheInUse>
              }
            />
            <Route path="/privacidade" element={<PrivacyPage />} />
            <Route
              path="/sobre"
              element={
                <>
                  <h1>Sobre o RepoAcademy</h1>
                  <VersionLabel />
                  <p>
                    Uma plataforma de estudo com conteúdo aberto e acesso sem
                    cadastro.
                  </p>
                  <ul>
                    <li>
                      <Link to="/privacidade">Privacidade</Link>
                    </li>
                    <li>
                      <a href="/assets/THIRD-PARTY-NOTICES.txt">
                        Licenças e avisos de terceiros
                      </a>
                    </li>
                  </ul>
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

applyTheme(readTheme());
window.addEventListener("storage", (event) => {
  if (event.key === themeKey || event.key === null) applyTheme(readTheme());
});

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
