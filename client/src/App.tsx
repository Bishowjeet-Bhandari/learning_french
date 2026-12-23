import { useCallback } from "react";
import { AnswerForm } from "./components/AnswerForm";
import { FeedbackCard } from "./components/FeedbackCard";
import { ModeTabs } from "./components/ModeTabs";
import { PracticePrompt } from "./components/PracticePrompt";
import { SessionSummary } from "./components/SessionSummary";
import { useFrenchSpeech } from "./hooks/useFrenchSpeech";
import { usePracticeSession } from "./hooks/usePracticeSession";
import { generateFrenchNumber } from "../../shared/src/numbers.js";
import "./App.css";

function App() {
  const session = usePracticeSession();
  const { hasFrenchVoice, speakFrench } = useFrenchSpeech();
  const frenchNumber = session.question ? generateFrenchNumber(session.question.number) : "";
  const playFrench = useCallback(() => speakFrench(frenchNumber), [frenchNumber, speakFrench]);

  return <main className="app-shell">
    <header className="site-header">
      <p className="eyebrow">French, one small step at a time</p>
      <h1>Numbers practice</h1>
      <p className="intro">Start gently with 1–10. Each mode has its own mastery.</p>
    </header>

    <section className="practice-card" aria-labelledby="practice-title">
      <ModeTabs mode={session.mode} onChooseMode={session.chooseMode} />
      <div className="question-area">
        {session.question ? <>
          <PracticePrompt
            frenchNumber={frenchNumber}
            hasFrenchVoice={hasFrenchVoice}
            onPlayFrench={playFrench}
            question={session.question}
          />
          <AnswerForm
            key={`${session.question.number}-${session.question.mode}`}
            locked={session.feedback !== null}
            needsDigits={session.question.mode !== "digits-to-french"}
            onSubmitAnswer={session.submitAnswer}
          />
          {session.feedback && <FeedbackCard feedback={session.feedback} onNextQuestion={session.nextQuestion} />}
        </> : <div className="complete-card">
          <h2>This mode is complete for now.</h2>
          <p>Every available number in this mode has a future review date. Try another mode or come back when a review is due.</p>
        </div>}
      </div>
    </section>

    <SessionSummary masteredCount={session.masteredCount} reviewCount={session.reviewCount} />
  </main>;
}

export default App;
