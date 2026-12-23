import { useCallback, useEffect, useMemo, useState } from "react";

export function useFrenchSpeech(): { hasFrenchVoice: boolean; speakFrench: (text: string) => void } {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const frenchVoice = useMemo(
    () => voices.find((voice) => voice.lang.toLowerCase() === "fr-fr")
      ?? voices.find((voice) => voice.lang.toLowerCase().startsWith("fr")),
    [voices],
  );

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const updateVoices = () => setVoices(window.speechSynthesis.getVoices());
    updateVoices();
    window.speechSynthesis.addEventListener("voiceschanged", updateVoices);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", updateVoices);
  }, []);

  const speakFrench = useCallback((text: string): void => {
    if (!frenchVoice) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.voice = frenchVoice;
    window.speechSynthesis.speak(utterance);
  }, [frenchVoice]);

  return { hasFrenchVoice: Boolean(frenchVoice), speakFrench };
}
