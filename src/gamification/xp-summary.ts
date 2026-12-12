import { liveQuery } from "dexie";
import { db } from "../library/library-database";

const visibleDays = 7;

async function readExperience() {
  const subtotals = {
    "lesson-first-completed": 0,
    "scheduled-review-completed": 0,
  };
  const days = new Map<number, number>();
  await db.xpEvents.each(({ occurredAt, eventType, amount }) => {
    const day = new Date(occurredAt).setHours(0, 0, 0, 0);
    subtotals[eventType] += amount;
    days.set(day, (days.get(day) ?? 0) + amount);
  });
  const total =
    subtotals["lesson-first-completed"] +
    subtotals["scheduled-review-completed"];
  let accumulated = total;
  const recent = [...days.keys()]
    .sort((left, right) => right - left)
    .slice(0, visibleDays)
    .map((day) => {
      const earned = days.get(day)!;
      const point = { day, earned, accumulated };
      accumulated -= earned;
      return point;
    })
    .reverse();
  return { total, subtotals, recent };
}

export function observeExperience() {
  return liveQuery(readExperience);
}
