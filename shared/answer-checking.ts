import { getAcceptedFrenchNumberSpellings, normalizeFrenchAnswer } from "./numbers.js";

export const ANSWER_TYPES = Object.freeze({
  DIGITS: "digits",
  FRENCH: "french",
} as const);

export type AnswerType = (typeof ANSWER_TYPES)[keyof typeof ANSWER_TYPES];

export interface NumberAnswerSubmission {
  number: number;
  answer: unknown;
  answerType: AnswerType;
}

export interface NumberAnswerResult {
  isCorrect: boolean;
  normalizedAnswer: string;
  acceptedAnswers: string[];
  correctAnswer: string;
}

/** Checks one submitted answer and returns display-ready correct answers. */
export function checkNumberAnswer({ number, answer, answerType }: NumberAnswerSubmission): NumberAnswerResult {
  if (!Object.values(ANSWER_TYPES).includes(answerType)) {
    throw new TypeError(`Unknown answer type: ${answerType}`);
  }

  const normalizedAnswer = answerType === ANSWER_TYPES.DIGITS
    ? normalizeDigitAnswer(answer)
    : normalizeFrenchAnswer(answer);
  const acceptedAnswers = answerType === ANSWER_TYPES.DIGITS
    ? [String(number)]
    : getAcceptedFrenchNumberSpellings(number);
  const normalizedAcceptedAnswers = acceptedAnswers.map((acceptedAnswer) => (
    answerType === ANSWER_TYPES.DIGITS
      ? normalizeDigitAnswer(acceptedAnswer)
      : normalizeFrenchAnswer(acceptedAnswer)
  ));

  return {
    isCorrect: normalizedAcceptedAnswers.includes(normalizedAnswer),
    normalizedAnswer,
    acceptedAnswers,
    correctAnswer: acceptedAnswers[0],
  };
}

export function normalizeDigitAnswer(answer: unknown): string {
  const trimmedAnswer = String(answer ?? "").trim();
  return /^\d+$/.test(trimmedAnswer) ? String(Number(trimmedAnswer)) : "";
}
