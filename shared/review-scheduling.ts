export const MASTERY_LEVELS = Object.freeze([0, 25, 50, 75, 100] as const);
export type MasteryLevel = (typeof MASTERY_LEVELS)[number];

export const REVIEW_INTERVAL_DAYS: Readonly<Record<Exclude<MasteryLevel, 0>, number>> = Object.freeze({
  25: 1,
  50: 10,
  75: 30,
  100: 180,
});

export interface ReviewIdentity {
  itemType: string;
  itemId: string;
  mode: string;
}

export interface ReviewRecord extends ReviewIdentity {
  level: MasteryLevel;
  nextReviewAt: string | null;
}

export interface ScheduledReviewRecord extends ReviewRecord {
  requeueInSession: boolean;
}

export function createReviewRecord({ itemType, itemId, mode }: ReviewIdentity): ReviewRecord {
  assertReviewIdentity({ itemType, itemId, mode });
  return { itemType, itemId, mode, level: 0, nextReviewAt: null };
}

/** Creates the next review state; wrong answers are queued again for this session. */
export function scheduleReview(
  record: ReviewRecord,
  wasCorrect: boolean,
  reviewedAt: Date | string = new Date(),
): ScheduledReviewRecord {
  assertReviewRecord(record);
  const reviewDate = asDate(reviewedAt);

  if (!wasCorrect) {
    return { ...record, level: 0, nextReviewAt: reviewDate.toISOString(), requeueInSession: true };
  }

  const nextLevel = getNextMasteryLevel(record.level);
  if (nextLevel === 0) {
    throw new Error("A correct answer must advance to a reviewable mastery level.");
  }

  return {
    ...record,
    level: nextLevel,
    nextReviewAt: addDays(reviewDate, REVIEW_INTERVAL_DAYS[nextLevel]).toISOString(),
    requeueInSession: false,
  };
}

export function isReviewDue(record: ReviewRecord, at: Date | string = new Date()): boolean {
  assertReviewRecord(record);
  return record.level !== 0 && record.nextReviewAt !== null && asDate(record.nextReviewAt) <= asDate(at);
}

export function getNextMasteryLevel(currentLevel: MasteryLevel): MasteryLevel {
  assertMasteryLevel(currentLevel);
  const currentIndex = MASTERY_LEVELS.indexOf(currentLevel);
  return MASTERY_LEVELS[Math.min(currentIndex + 1, MASTERY_LEVELS.length - 1)];
}

function addDays(date: Date, days: number): Date {
  const scheduledDate = new Date(date);
  scheduledDate.setUTCDate(scheduledDate.getUTCDate() + days);
  return scheduledDate;
}

function assertReviewRecord(record: ReviewRecord): void {
  assertReviewIdentity(record);
  assertMasteryLevel(record.level);
  if (record.nextReviewAt !== null) asDate(record.nextReviewAt);
}

function assertReviewIdentity({ itemType, itemId, mode }: ReviewIdentity): void {
  if (![itemType, itemId, mode].every((value) => typeof value === "string" && value.trim())) {
    throw new TypeError("Review records need non-empty itemType, itemId, and mode values.");
  }
}

function assertMasteryLevel(level: number): asserts level is MasteryLevel {
  if (!MASTERY_LEVELS.includes(level as MasteryLevel)) {
    throw new RangeError(`Unsupported mastery level: ${level}`);
  }
}

function asDate(value: Date | string): Date {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) throw new TypeError("A valid review date is required.");
  return date;
}
