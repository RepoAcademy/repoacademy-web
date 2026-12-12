export const snapshotRoute =
  "/biblioteca/:provider/:repositoryId/:contentId/:commitSha";

type Identity = {
  provider: "github";
  repositoryId: string;
  contentId: string;
  commitSha: string;
};

export type StudySelection =
  | { kind: "content"; includeOutlines?: boolean }
  | { kind: "trail"; trailId: string }
  | { kind: "activity"; courseId: string; lessonId: string; activityId: string }
  | { kind: "flashcards"; courseId: string; lessonId: string }
  | { kind: "course"; courseId: string }
  | { kind: "lesson"; courseId: string; lessonId: string };

export function snapshotPath(identity: Identity) {
  return `/biblioteca/${identity.provider}/${identity.repositoryId}/${identity.contentId}/${identity.commitSha}`;
}

export function trailPath(base: string, trailId: string) {
  return `${base}/trilhas/${trailId}`;
}

export function coursePath(base: string, courseId: string) {
  return `${base}/cursos/${courseId}`;
}

export function lessonPath(base: string, courseId: string, lessonId: string) {
  return `${coursePath(base, courseId)}/aulas/${lessonId}`;
}

export function flashcardsPath(
  base: string,
  courseId: string,
  lessonId: string,
) {
  return `${lessonPath(base, courseId, lessonId)}/flashcards`;
}

export function activityPath(
  base: string,
  courseId: string,
  lessonId: string,
  activityId: string,
) {
  return `${lessonPath(base, courseId, lessonId)}/atividades/${activityId}`;
}

export function quizPath(sessionId: string) {
  return `/questionarios/${sessionId}`;
}

const id = /^(?=.{1,64}$)[a-z0-9]+(?:-[a-z0-9]+)*$(?![\s\S])/;
const sha = /^[a-f0-9]{40}$(?![\s\S])/;
const repositoryId = /^[1-9][0-9]{0,15}$(?![\s\S])/;

export function parseStudyRoute(
  params: Readonly<Record<string, string | undefined>>,
  flashcards = false,
) {
  if (
    params.provider !== "github" ||
    !params.repositoryId ||
    !repositoryId.test(params.repositoryId) ||
    !Number.isSafeInteger(Number(params.repositoryId)) ||
    !params.contentId ||
    !id.test(params.contentId) ||
    !params.commitSha ||
    !sha.test(params.commitSha) ||
    (params.activityId !== undefined &&
      (!params.lessonId || !id.test(params.activityId))) ||
    (params.trailId !== undefined && !id.test(params.trailId)) ||
    (params.courseId !== undefined && !id.test(params.courseId)) ||
    (params.lessonId !== undefined &&
      (!params.courseId || !id.test(params.lessonId)))
  ) {
    return null;
  }
  const identity: Identity = {
    provider: params.provider,
    repositoryId: params.repositoryId,
    contentId: params.contentId,
    commitSha: params.commitSha,
  };
  const selection: StudySelection =
    params.activityId && params.courseId && params.lessonId
      ? {
          kind: "activity",
          courseId: params.courseId,
          lessonId: params.lessonId,
          activityId: params.activityId,
        }
      : params.trailId
        ? { kind: "trail", trailId: params.trailId }
        : params.courseId
          ? params.lessonId
            ? {
                kind: flashcards ? "flashcards" : "lesson",
                courseId: params.courseId,
                lessonId: params.lessonId,
              }
            : { kind: "course", courseId: params.courseId }
          : { kind: "content" };
  return {
    base: snapshotPath(identity),
    snapshotKey: JSON.stringify([
      identity.provider,
      identity.repositoryId,
      identity.contentId,
      identity.commitSha,
    ]),
    selection,
  };
}
