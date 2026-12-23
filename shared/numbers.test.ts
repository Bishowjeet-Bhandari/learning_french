import test from "node:test";
import assert from "node:assert/strict";

import {
  generateFrenchNumber,
  getAcceptedFrenchNumberSpellings,
  NUMBER_SPELLINGS,
} from "./numbers.js";

test("generates every supported French number", () => {
  for (let number = 1; number <= 100; number += 1) {
    assert.match(generateFrenchNumber(number), /\S/);
  }
});

test("uses France-French forms at important boundaries", () => {
  assert.equal(generateFrenchNumber(1), "un");
  assert.equal(generateFrenchNumber(17), "dix-sept");
  assert.equal(generateFrenchNumber(21), "vingt et un");
  assert.equal(generateFrenchNumber(71), "soixante et onze");
  assert.equal(generateFrenchNumber(72), "soixante-douze");
  assert.equal(generateFrenchNumber(80), "quatre-vingts");
  assert.equal(generateFrenchNumber(81), "quatre-vingt-un");
  assert.equal(generateFrenchNumber(91), "quatre-vingt-onze");
  assert.equal(generateFrenchNumber(100), "cent");
});

test("offers traditional and fully hyphenated spellings", () => {
  assert.equal(generateFrenchNumber(21, NUMBER_SPELLINGS.HYPHENATED), "vingt-et-un");
  assert.deepEqual(getAcceptedFrenchNumberSpellings(71), [
    "soixante et onze",
    "soixante-et-onze",
  ]);
});

test("rejects numbers outside the milestone range", () => {
  assert.throws(() => generateFrenchNumber(0), RangeError);
  assert.throws(() => generateFrenchNumber(101), RangeError);
  assert.throws(() => generateFrenchNumber(1.5), RangeError);
});
