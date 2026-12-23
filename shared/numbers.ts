const ONE_TO_SIXTEEN = [
  "",
  "un",
  "deux",
  "trois",
  "quatre",
  "cinq",
  "six",
  "sept",
  "huit",
  "neuf",
  "dix",
  "onze",
  "douze",
  "treize",
  "quatorze",
  "quinze",
  "seize",
] as const;

const TENS: Record<number, string> = {
  20: "vingt",
  30: "trente",
  40: "quarante",
  50: "cinquante",
  60: "soixante",
};

export const NUMBER_SPELLINGS = Object.freeze({
  TRADITIONAL: "traditional",
  HYPHENATED: "hyphenated",
} as const);

export type NumberSpelling = (typeof NUMBER_SPELLINGS)[keyof typeof NUMBER_SPELLINGS];

/** Produces a France-French cardinal number from 1 through 100. */
export function generateFrenchNumber(
  number: number,
  spelling: NumberSpelling = NUMBER_SPELLINGS.TRADITIONAL,
): string {
  assertSupportedNumber(number);
  assertSpelling(spelling);

  if (number <= 16) return ONE_TO_SIXTEEN[number];
  if (number < 20) return `dix-${ONE_TO_SIXTEEN[number - 10]}`;

  if (number < 70) {
    const tens = Math.floor(number / 10) * 10;
    const unit = number % 10;
    if (unit === 0) return TENS[tens];
    if (unit === 1) {
      return spelling === NUMBER_SPELLINGS.HYPHENATED
        ? `${TENS[tens]}-et-un`
        : `${TENS[tens]} et un`;
    }
    return `${TENS[tens]}-${ONE_TO_SIXTEEN[unit]}`;
  }

  if (number < 80) {
    if (number === 71) {
      return spelling === NUMBER_SPELLINGS.HYPHENATED ? "soixante-et-onze" : "soixante et onze";
    }
    return `soixante-${generateFrenchNumber(number - 60, spelling)}`;
  }

  if (number === 80) return "quatre-vingts";
  if (number < 100) return `quatre-vingt-${generateFrenchNumber(number - 80, spelling)}`;
  return "cent";
}

export function getAcceptedFrenchNumberSpellings(number: number): string[] {
  return [...new Set([
    generateFrenchNumber(number, NUMBER_SPELLINGS.TRADITIONAL),
    generateFrenchNumber(number, NUMBER_SPELLINGS.HYPHENATED),
  ])];
}

export function normalizeFrenchAnswer(answer: unknown): string {
  return String(answer ?? "")
    .normalize("NFKC")
    .trim()
    .toLocaleLowerCase("fr-FR")
    .replace(/[–—−]/g, "-")
    .replace(/\s+/g, " ");
}

function assertSupportedNumber(number: number): void {
  if (!Number.isInteger(number) || number < 1 || number > 100) {
    throw new RangeError("French numbers are supported only from 1 through 100.");
  }
}

function assertSpelling(spelling: string): asserts spelling is NumberSpelling {
  if (!Object.values(NUMBER_SPELLINGS).includes(spelling as NumberSpelling)) {
    throw new TypeError(`Unknown spelling style: ${spelling}`);
  }
}
