import { useEffect } from "react";
import { MODE_DETAILS, type Question } from "../practice";

interface PracticePromptProps {
  question: Question;
  frenchNumber: string;
  hasFrenchVoice: boolean;
  onPlayFrench: () => void;
}

export function PracticePrompt({ question, frenchNumber, hasFrenchVoice, onPlayFrench }: PracticePromptProps) {
  useEffect(() => {
    if (question.mode === "listen-to-digits" && hasFrenchVoice) onPlayFrench();
  }, [frenchNumber, hasFrenchVoice, onPlayFrench, question.mode]);

  return <>
    <p className="question-count">Starter set · 1–10</p>
    <h2 id="practice-title">{MODE_DETAILS[question.mode].instruction}</h2>
    {question.mode === "digits-to-french" && <output className="prompt-number">{question.number}</output>}
    {question.mode === "french-to-digits" && <output className="prompt-french">{frenchNumber}</output>}
    {question.mode === "listen-to-digits" && <div className="listen-prompt">
      <button className="listen-button" disabled={!hasFrenchVoice} onClick={onPlayFrench} type="button">🔊 Play French number</button>
      {!hasFrenchVoice && <p className="voice-note">No French browser voice is available. Try another browser or install an fr-FR voice.</p>}
    </div>}
  </>;
}
