interface ReviewScope {
  snapshotKey?: string;
  courseId?: string;
  lessonId?: string;
}

export function reviewPath(scope: ReviewScope = {}, study = false) {
  const parameters = new URLSearchParams();
  if (scope.snapshotKey) parameters.set("conteudo", scope.snapshotKey);
  if (scope.courseId) parameters.set("curso", scope.courseId);
  if (scope.lessonId) parameters.set("aula", scope.lessonId);
  const query = parameters.toString();
  return `/revisoes${study ? "/estudar" : ""}${query ? "?" + query : ""}`;
}
