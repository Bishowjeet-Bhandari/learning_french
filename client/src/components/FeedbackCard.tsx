import { type Feedback } from "../practice";

interface FeedbackCardProps { feedback: Feedback; onNextQuestion: () => void; }

export function FeedbackCard({ feedback, onNextQuestion }: FeedbackCardProps) {
  return <div className={feedback.isCorrect ? "feedback correct" : "feedback incorrect"} role="status">
    <strong>{feedback.isCorrect ? "Correct!" : "Not quite."}</strong>
    <p>{feedback.isCorrect ? `Mastery for this mode: ${feedback.level}%.` : `Correct answer: ${feedback.correctAnswer}.`}</p>
    {!feedback.isCorrect && <><p>{feedback.explanation}</p><p>We’ll ask this one again in this session.</p></>}
    <button className="primary-button" onClick={onNextQuestion} type="button">Next question</button>
  </div>;
}
