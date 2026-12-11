import assert from "node:assert/strict";
import test from "node:test";
import {
  loadScheduler,
  schedulerConfiguration,
} from "../src/review/scheduler.ts";

const now = Date.parse("2026-12-01T12:00:00Z");
const card = "cartao-de-referencia";

test("FSRS-6 reproduz as quatro avaliações iniciais com relógio controlado", async () => {
  assert.equal(schedulerConfiguration.modelVersion, "FSRS-6");
  assert.equal(schedulerConfiguration.libraryVersion, "6.0.1");
  const schedule = await loadScheduler();
  const expected = [
    ["again", 60_000, "learning-step"],
    ["hard", 330_000, "learning-step"],
    ["good", 600_000, "learning-step"],
    ["easy", 691_200_000, "regular"],
  ];
  for (const [rating, offset, kind] of expected) {
    const result = schedule(card, undefined, rating, now);
    assert.equal(result.state.dueAt, now + offset);
    assert.equal(result.kind, kind);
    assert.deepEqual(schedule(card, undefined, rating, now), result);
  }
});

test("estado serializado preserva a agenda e rejeita relógio regressivo", async () => {
  const schedule = await loadScheduler();
  const initial = schedule(card, undefined, "easy", now).state;
  const restored = JSON.parse(JSON.stringify(initial));
  const reviewed = schedule(card, restored, "again", initial.dueAt);
  assert.equal(reviewed.kind, "relearning-step");
  assert.equal(reviewed.state.dueAt, initial.dueAt + 600_000);
  assert.deepEqual(reviewed, schedule(card, initial, "again", initial.dueAt));
  assert.throws(() => schedule(card, restored, "good", now - 1), RangeError);
  assert.throws(
    () =>
      schedule(card, { ...restored, formatVersion: 2 }, "good", initial.dueAt),
    RangeError,
  );
});
