import test from "node:test";
import assert from "node:assert/strict";

import { ANSWER_TYPES, checkNumberAnswer, normalizeDigitAnswer } from "./answer-checking.js";

test("accepts digits with surrounding whitespace and leading zeroes", () => {
  const result = checkNumberAnswer({
    number: 71,
    answer: " 071 ",
    answerType: ANSWER_TYPES.DIGITS,
  });

  assert.equal(result.isCorrect, true);
  assert.equal(normalizeDigitAnswer("seventy-one"), "");
});

test("accepts both requested French spellings", () => {
  const traditional = checkNumberAnswer({
    number: 21,
    answer: "  Vingt   et un ",
    answerType: ANSWER_TYPES.FRENCH,
  });
  const hyphenated = checkNumberAnswer({
    number: 21,
    answer: "vingt-et-un",
    answerType: ANSWER_TYPES.FRENCH,
  });

  assert.equal(traditional.isCorrect, true);
  assert.equal(hyphenated.isCorrect, true);
  assert.deepEqual(hyphenated.acceptedAnswers, ["vingt et un", "vingt-et-un"]);
});

test("does not accept a close but wrong French number", () => {
  const result = checkNumberAnswer({
    number: 80,
    answer: "quatre-vingt",
    answerType: ANSWER_TYPES.FRENCH,
  });

  assert.equal(result.isCorrect, false);
  assert.equal(result.correctAnswer, "quatre-vingts");
});
