import { ContentError } from "./contracts";

interface VideoReference {
  id: string;
  title: string;
  url: string;
  description?: string;
  durationSeconds?: number;
  startSeconds?: number;
  transcript?: string;
}

export interface LessonVideo extends Omit<VideoReference, "url"> {
  watchUrl: string;
  embedUrl: string;
}

export function lessonVideos(value: unknown, path: string): LessonVideo[] {
  // RACS validates the shape before this adapter is called.
  const videos = (value ?? []) as VideoReference[];
  const ids = new Set<string>();
  return videos.map(({ url, ...video }) => {
    const source = new URL(url);
    const videoId =
      source.pathname === "/watch"
        ? source.searchParams.get("v")
        : source.pathname.split("/").at(-1);
    if (
      !videoId ||
      !/^[A-Za-z0-9_-]{11}$/.test(videoId) ||
      ids.has(video.id) ||
      (video.durationSeconds !== undefined &&
        (video.startSeconds ?? 0) >= video.durationSeconds)
    ) {
      throw new ContentError(
        "RACS-SEM-002",
        "A identificação ou o intervalo do vídeo é inválido.",
        path,
      );
    }
    ids.add(video.id);
    const embed = new URL("https://www.youtube-nocookie.com/embed/" + videoId);
    embed.searchParams.set("playsinline", "1");
    if (video.startSeconds)
      embed.searchParams.set("start", String(video.startSeconds));
    const watch = new URL("https://www.youtube.com/watch");
    watch.searchParams.set("v", videoId);
    if (video.startSeconds)
      watch.searchParams.set("t", String(video.startSeconds));
    return { ...video, watchUrl: watch.href, embedUrl: embed.href };
  });
}
