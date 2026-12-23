import { MODE_DETAILS, type PracticeMode } from "../practice";

interface ModeTabsProps { mode: PracticeMode; onChooseMode: (mode: PracticeMode) => void; }

export function ModeTabs({ mode, onChooseMode }: ModeTabsProps) {
  return <div className="mode-tabs" aria-label="Practice mode">
    {(Object.keys(MODE_DETAILS) as PracticeMode[]).map((practiceMode) => <button
      className={practiceMode === mode ? "mode-button active" : "mode-button"}
      key={practiceMode}
      onClick={() => onChooseMode(practiceMode)}
      type="button"
    >{MODE_DETAILS[practiceMode].title}</button>)}
  </div>;
}
