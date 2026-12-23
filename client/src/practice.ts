export type PracticeMode = "listen-to-digits" | "digits-to-french" | "french-to-digits";

export interface Question {
  number: number;
  mode: PracticeMode;
}

export interface Feedback {
  isCorrect: boolean;
  correctAnswer: string;
  explanation: string;
  level: number;
}

export const MODE_DETAILS: Record<PracticeMode, { title: string; instruction: string }> = {
  "listen-to-digits": { title: "Listen → digits", instruction: "Listen to the French number, then type its digits." },
  "digits-to-french": { title: "Digits → French", instruction: "Write this number in French." },
  "french-to-digits": { title: "French → digits", instruction: "Read the French number, then type its digits." },
};
