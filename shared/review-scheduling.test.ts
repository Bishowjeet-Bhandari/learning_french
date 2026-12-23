import test from "node:test";
import assert from "node:assert/strict";

import {
  createReviewRecord,
  isReviewDue,
  scheduleReview,
} from "./review-scheduling.js";
import type { ReviewRecord } from "./review-scheduling.js";

const reviewedAt = new Date("2026-12-23T12:00:00.000Z");
const numberReview = () => createReviewRecord({
  itemType: "number",
  itemId: "71",
  mode: "digits-to-french",
});

test("moves correct answers through all mastery intervals", () => {
  let record: ReviewRecord = numberReview();
  const expected = [
    [25, "2026-12-24T12:00:00.000Z"],
    [50, "2027-01-02T12:00:00.000Z"],
    [75, "2027-01-22T12:00:00.000Z"],
    [100, "2027-06-21T12:00:00.000Z"],
  ];

  for (const [level, nextReviewAt] of expected) {
    const updated = scheduleReview(record, true, reviewedAt);
    assert.equal(updated.level, level);
    assert.equal(updated.nextReviewAt, nextReviewAt);
    assert.equal(updated.requeueInSession, false);
    record = updated;
  }
});

test("keeps a mastered item at 100% and schedules it for 180 days", () => {
  const record: ReviewRecord = { ...numberReview(), level: 100, nextReviewAt: "2026-12-23T12:00:00.000Z" };
  const updated = scheduleReview(record, true, reviewedAt);

  assert.equal(updated.level, 100);
  assert.equal(updated.nextReviewAt, "2027-06-21T12:00:00.000Z");
});

test("resets wrong answers and marks them for a later session retry", () => {
  const record: ReviewRecord = { ...numberReview(), level: 75, nextReviewAt: "2027-01-22T12:00:00.000Z" };
  const updated = scheduleReview(record, false, reviewedAt);

  assert.equal(updated.level, 0);
  assert.equal(updated.nextReviewAt, "2026-12-23T12:00:00.000Z");
  assert.equal(updated.requeueInSession, true);
});

test("only scheduled, non-new reviews are due", () => {
  assert.equal(isReviewDue(numberReview(), reviewedAt), false);

  const scheduled: ReviewRecord = { ...numberReview(), level: 25, nextReviewAt: "2026-12-24T12:00:00.000Z" };
  assert.equal(isReviewDue(scheduled, reviewedAt), false);
  assert.equal(isReviewDue(scheduled, "2026-12-24T12:00:00.000Z"), true);
});
