export interface LessonKey {
  snapshotKey: string;
  courseId: string;
  lessonId: string;
}

export interface LessonAdmission extends LessonKey {
  lessonRevision: number;
  entryVersion: number;
  generation: string;
}

export type LessonProgress = LessonKey & {
  lessonRevision: number;
  startedAt: number;
  lastAccessedAt: number;
  recordVersion: number;
} & ({ status: "in-progress" } | { status: "completed"; completedAt: number });

export interface StudyPosition extends LessonKey {
  updatedAt: number;
  recordVersion: number;
}

export interface LessonReward {
  rewardKey: string;
  eventType: "lesson-first-completed";
  amount: number;
  occurredAt: number;
  policyVersion: string;
  source: LessonKey & { type: "lesson-completion"; lessonRevision: number };
}
