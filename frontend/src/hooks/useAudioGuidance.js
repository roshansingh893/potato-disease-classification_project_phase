// KisanAI - Accessible Web Speech Audio Guidance Hook
// Provides non-blocking, user-controlled speech synthesis for farmers across Indian languages.
// Falls back gracefully if browser speech synthesis or specific dialect is unavailable.

import { useState, useEffect, useRef, useCallback } from "react";

export const cleanTextForSpeech = (rawText) => {
  if (!rawText) return "";
  let clean = rawText;
  // Remove markdown headers, bold, italics, inline code, list asterisks
  clean = clean.replace(/[*_#`~]/g, "");
  // Remove markdown links [title](url) -> title
  clean = clean.replace(/\[(.*?)\]\(.*?\)/g, "$1");
  // Remove raw URLs
  clean = clean.replace(/https?:\/\/\S+/g, "");
  // Remove repetitive disclaimers from voice stream so voice remains conversational
  clean = clean.replace(/Safety Advisory:.*$/is, "");
  clean = clean.replace(/सुरक्षा निर्देश:.*$/is, "");
  clean = clean.replace(/ਸੁਰੱਖਿਆ ਚੇਤਾਵਨੀ:.*$/is, "");
  clean = clean.replace(/सुरक्षा सलाह:.*$/is, "");
  // Normalize whitespace
  clean = clean.replace(/\s+/g, " ").trim();
  return clean;
};

export const useAudioGuidance = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackId, setCurrentTrackId] = useState(null);
  const [isSupported, setIsSupported] = useState(false);
  const utteranceRef = useRef(null);
  const audioPlayerRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsSupported(true);
    }
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined") {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (audioPlayerRef.current) {
        try {
          audioPlayerRef.current.pause();
          audioPlayerRef.current.currentTime = 0;
        } catch (e) {}
        audioPlayerRef.current = null;
      }
    }
    setIsPlaying(false);
    setCurrentTrackId(null);
  }, []);

  const speak = useCallback(
    (text, langCode = "hi", trackId = "default", skipSanitization = false) => {
      if (!text || typeof window === "undefined") {
        return;
      }

      // If this exact track is already playing, toggle it off
      if (isPlaying && currentTrackId === trackId) {
        stop();
        return;
      }

      // Stop any active speech before starting fresh
      stop();

      const spokenText = skipSanitization ? text : cleanTextForSpeech(text);
      if (!spokenText) return;

      const code =
        typeof langCode === "object" && langCode !== null
          ? langCode.code || "en"
          : langCode || "en";
      const cleanLang = String(code).toLowerCase().trim();

      // Map language code to BCP 47 tag
      let bcp47 = "hi-IN";
      if (cleanLang === "en") bcp47 = "en-IN";
      else if (cleanLang === "pa") bcp47 = "pa-IN";
      else if (cleanLang === "doi") bcp47 = "hi-IN";
      else if (cleanLang === "bn") bcp47 = "bn-IN";
      else if (cleanLang === "te") bcp47 = "te-IN";
      else if (cleanLang === "mr") bcp47 = "mr-IN";

      // Check if browser has a native voice installed that can pronounce this language
      const voices =
        "speechSynthesis" in window ? window.speechSynthesis.getVoices() : [];
      const hasNativeVoice = voices.some((v) => {
        const vLang = (v.lang || "").toLowerCase();
        return (
          vLang === bcp47.toLowerCase() ||
          vLang.startsWith(bcp47.split("-")[0].toLowerCase())
        );
      });

      // If native voice exists in browser (e.g. English, or Hindi in Chrome):
      if (hasNativeVoice && "speechSynthesis" in window) {
        const utterance = new window.SpeechSynthesisUtterance(spokenText);
        utterance.lang = bcp47;
        utterance.rate = 0.94;
        utterance.pitch = 1.0;

        const matchingVoice =
          voices.find((v) => v.lang === bcp47) ||
          voices.find((v) => v.lang.startsWith(bcp47.split("-")[0]));
        if (matchingVoice) {
          utterance.voice = matchingVoice;
        }

        utterance.onstart = () => {
          setIsPlaying(true);
          setCurrentTrackId(trackId);
        };

        utterance.onend = () => {
          setIsPlaying(false);
          setCurrentTrackId(null);
        };

        utterance.onerror = (e) => {
          if (e.error !== "canceled" && e.error !== "interrupted") {
            console.warn("Speech synthesis notice:", e.error);
          }
          setIsPlaying(false);
          setCurrentTrackId(null);
        };

        utteranceRef.current = utterance;
        window.speechSynthesis.speak(utterance);
        return;
      }

      // If browser lacks a native voice for this language (e.g. Punjabi, Dogri, Bengali):
      // Stream natural, human-like audio from backend /tts endpoint!
      try {
        const rawApiUrl =
          process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";
        const baseApiUrl = rawApiUrl
          .replace(/\/predict\/?$/, "")
          .replace(/\/+$/, "");
        const ttsUrl = `${baseApiUrl}/tts?text=${encodeURIComponent(
          spokenText.slice(0, 800)
        )}&language=${encodeURIComponent(cleanLang)}`;

        const audio = new Audio(ttsUrl);
        audioPlayerRef.current = audio;

        audio.onplay = () => {
          setIsPlaying(true);
          setCurrentTrackId(trackId);
        };

        audio.onended = () => {
          setIsPlaying(false);
          setCurrentTrackId(null);
          audioPlayerRef.current = null;
        };

        audio.onerror = (e) => {
          console.warn("Backend TTS playback notice:", e);
          setIsPlaying(false);
          setCurrentTrackId(null);
          audioPlayerRef.current = null;
        };

        audio.play().catch((err) => {
          console.warn("Audio play prevented:", err);
          setIsPlaying(false);
          setCurrentTrackId(null);
          audioPlayerRef.current = null;
        });
      } catch (err) {
        console.warn("Failed to initialize audio stream:", err);
        setIsPlaying(false);
        setCurrentTrackId(null);
      }
    },
    [isPlaying, currentTrackId, stop]
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    speak,
    stop,
    isPlaying,
    currentTrackId,
    isSupported,
  };
};

export default useAudioGuidance;
