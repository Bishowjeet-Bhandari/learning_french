interface SessionSummaryProps { reviewCount: number; masteredCount: number; }

export function SessionSummary({ reviewCount, masteredCount }: SessionSummaryProps) {
  return <aside className="session-note"><h2>Today’s session</h2>
    <p>{reviewCount} item/mode{reviewCount === 1 ? "" : "s"} practised · {masteredCount} mastered.</p>
    <p className="muted">Progress is kept only while this page is open. Saving it to your local database is the next step.</p>
  </aside>;
}
