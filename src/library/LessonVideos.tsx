import { useState } from "react";
import { TheoryLesson } from "../content/TheoryLesson";
import type { StudyResult } from "./read-study";
import styles from "./study.module.css";

type Videos = Extract<StudyResult, { kind: "lesson" }>["videos"];

export function LessonVideos({ videos }: { videos: Videos }) {
  const [active, setActive] = useState<string>();
  const [failed, setFailed] = useState<string>();

  function toggle(id: string) {
    if (active === id) {
      setActive(undefined);
      return;
    }
    if (!navigator.onLine) {
      setFailed(id);
      return;
    }
    setFailed(undefined);
    setActive(id);
  }

  return (
    <section className={styles.section} aria-labelledby="lesson-videos">
      <h2 id="lesson-videos">Vídeos</h2>
      <p>Carregar um vídeo conecta este navegador ao YouTube.</p>
      {active && videos.length > 1 && (
        <p>Carregar outro vídeo encerra o atual.</p>
      )}
      {videos.map((video) => (
        <section key={video.id} className={styles.video}>
          <h3>{video.title}</h3>
          {video.description && <p>{video.description}</p>}
          {video.durationSeconds && (
            <p className={styles.meta}>
              Duração informada: {Math.floor(video.durationSeconds / 60)} min{" "}
              {video.durationSeconds % 60} s
            </p>
          )}
          <button
            type="button"
            className={styles.action}
            onClick={() => toggle(video.id)}
          >
            {active === video.id ? "Encerrar vídeo" : "Carregar vídeo"}:{" "}
            {video.title}
          </button>
          <p>
            <a href={video.watchUrl} target="_blank" rel="noopener noreferrer">
              Abrir no YouTube (nova aba)
            </a>
          </p>
          {failed === video.id && (
            <p role="alert">
              Não foi possível carregar o vídeo. Verifique a conexão ou use o
              link do YouTube.
            </p>
          )}
          {active === video.id && (
            <iframe
              className={styles.player}
              src={video.embedUrl}
              title={`YouTube: ${video.title}`}
              referrerPolicy="strict-origin-when-cross-origin"
              sandbox="allow-scripts allow-same-origin allow-presentation"
              allowFullScreen
              onError={() => {
                setFailed(video.id);
                setActive(undefined);
              }}
            />
          )}
          {video.transcript && (
            <details>
              <summary>Transcrição</summary>
              {video.caption ? (
                <TheoryLesson markdown={video.caption} />
              ) : (
                <p>Transcrição indisponível nesta cópia.</p>
              )}
            </details>
          )}
        </section>
      ))}
    </section>
  );
}
