import { useState } from "react";
import { ANSWER_TYPES, checkNumberAnswer } from "../../../shared/src/answer-checking.js";
import { getFrenchNumberExplanation } from "../../../shared/src/numbers.js";
import {
  createReviewRecord,
  isReviewDue,
  type ReviewRecord,
  scheduleReview,
} from "../../../shared/src/review-scheduling.js";
import { type Feedback, type PracticeMode, type Question } from "../practice";

const STARTER_NUMBERS = Array.from({ length: 10 }, (_, index) => index + 1);

function keyFor(question: Question): string {
  return `number:${question.number}:${question.mode}`;
}

function selectNewQuestion(
  mode: PracticeMode,
  records: Record<string, ReviewRecord>,
  previousNumber?: number,
): Question | null {
  const eligible = STARTER_NUMBERS.filter((number) => {
    const record = records[`number:${number}:${mode}`];
    return !record || isReviewDue(record);
  });
  const candidates = eligible.filter((number) => number !== previousNumber);
  const choices = candidates.length > 0 ? candidates : eligible;
  if (choices.length === 0) return null;
  return { number: choices[Math.floor(Math.random() * choices.length)], mode };
}

export function usePracticeSession() {
  const [mode, setMode] = useState<PracticeMode>("listen-to-digits");
  const [question, setQuestion] = useState<Question | null>(() => selectNewQuestion("listen-to-digits", {}));
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [reviews, setReviews] = useState<Record<string, ReviewRecord>>({});
  const [retryQueue, setRetryQueue] = useState<Question[]>([]);

  function chooseMode(nextMode: PracticeMode): void {
    setMode(nextMode);
    setQuestion(selectNewQuestion(nextMode, reviews, question?.number));
    setFeedback(null);
  }

  function submitAnswer(answer: string): void {
    if (!question || feedback) return;
    const result = checkNumberAnswer({
      number: question.number,
      answer,
      answerType: question.mode === "digits-to-french" ? ANSWER_TYPES.FRENCH : ANSWER_TYPES.DIGITS,
    });
    const key = keyFor(question);
    const currentRecord = reviews[key] ?? createReviewRecord({
      itemType: "number",
      itemId: String(question.number),
      mode: question.mode,
    });
    const updatedRecord = scheduleReview(currentRecord, result.isCorrect);

    setReviews((currentReviews) => ({ ...currentReviews, [key]: updatedRecord }));
    if (!result.isCorrect) {
      setRetryQueue((queuedQuestions) => queuedQuestions.some((queued) => keyFor(queued) === key)
        ? queuedQuestions
        : [...queuedQuestions, question]);
    }
    setFeedback({
      isCorrect: result.isCorrect,
      correctAnswer: result.correctAnswer,
      explanation: getFrenchNumberExplanation(question.number),
      level: updatedRecord.level,
    });
  }

  function nextQuestion(): void {
    const retryIndex = retryQueue.findIndex((queuedQuestion) => queuedQuestion.mode === mode);
    if (retryIndex >= 0) {
      const retryQuestion = retryQueue[retryIndex];
      setQuestion(retryQuestion);
      setRetryQueue((queuedQuestions) => queuedQuestions.filter((_, index) => index !== retryIndex));
    } else {
      setQuestion(selectNewQuestion(mode, reviews, question?.number));
    }
    setFeedback(null);
  }

  return {
    mode,
    question,
    feedback,
    reviewCount: Object.keys(reviews).length,
    masteredCount: Object.values(reviews).filter((review) => review.level === 100).length,
    chooseMode,
    submitAnswer,
    nextQuestion,
  };
}
