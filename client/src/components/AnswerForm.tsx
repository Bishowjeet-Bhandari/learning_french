import { type FormEvent, useEffect, useState } from "react";

interface AnswerFormProps { needsDigits: boolean; locked: boolean; onSubmitAnswer: (answer: string) => void; }

export function AnswerForm({ needsDigits, locked, onSubmitAnswer }: AnswerFormProps) {
  const [answer, setAnswer] = useState("");
  useEffect(() => setAnswer(""), [needsDigits, locked]);
  function submit(event: FormEvent<HTMLFormElement>): void { event.preventDefault(); onSubmitAnswer(answer); }
  return <form className="answer-form" onSubmit={submit}>
    <label htmlFor="answer">Your answer</label>
    <input autoComplete="off" autoFocus disabled={locked} id="answer" inputMode={needsDigits ? "numeric" : "text"} onChange={(event) => setAnswer(event.target.value)} placeholder={needsDigits ? "Type digits, e.g. 7" : "Type French, e.g. sept"} value={answer} />
    {!locked && <button className="primary-button" type="submit">Check answer</button>}
  </form>;
}
