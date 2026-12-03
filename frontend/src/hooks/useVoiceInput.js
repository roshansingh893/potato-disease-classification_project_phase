// KisanAI - Voice Question Input Hook (Speech-to-Text)
// Enables natural voice interaction for Indian farmers using Web Speech API.
// Provides live transcript preview, BCP-47 regional language mapping, and clean error handling.

import { useState, useEffect, useRef, useCallback } from "react";

export const useVoiceInput = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState(null);
  const [isSupported, setIsSupported] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        setIsSupported(true);
      }
    }
  }, []);

  const getBcp47 = (langCode) => {
    switch (langCode) {
      case "hi":
        return "hi-IN";
      case "pa":
        return "pa-IN";
      case "doi":
        return "hi-IN"; // Dogri in Devanagari falls back to Hindi regional voice recognizer
      case "bn":
        return "bn-IN";
      case "te":
        return "te-IN";
      case "mr":
        return "mr-IN";
      case "en":
      default:
        return "en-IN";
    }
  };

  const startListening = useCallback((langCode = "hi", onResultCallback = null) => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Speech recognition is not supported in this browser. Please use Chrome or Edge.");
      return;
    }

    try {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }

      const recognition = new SpeechRecognition();
      recognition.lang = getBcp47(langCode);
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
        setError(null);
      };

      recognition.onresult = (event) => {
        let currentTranscript = "";
        for (let i = event.resultIndex; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
        if (onResultCallback && currentTranscript.trim()) {
          onResultCallback(currentTranscript);
        }
      };

      recognition.onerror = (event) => {
        console.warn("Speech recognition notice:", event.error);
        if (event.error === "not-allowed") {
          setError("Microphone permission denied. Please allow microphone access in your browser.");
        } else if (event.error === "no-speech") {
          setError("No voice detected. Please speak clearly into your microphone.");
        } else if (event.error !== "aborted") {
          setError(`Voice input issue: ${event.error}`);
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.error("Failed to start speech recognition:", err);
      setError("Could not start microphone. Please try again.");
      setIsListening(false);
    }
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        // ignore
      }
    }
    setIsListening(false);
  }, []);

  const cancelListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {
        // ignore
      }
    }
    setTranscript("");
    setIsListening(false);
    setError(null);
  }, []);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  return {
    isListening,
    transcript,
    setTranscript,
    startListening,
    stopListening,
    cancelListening,
    isSupported,
    error,
    setError,
  };
};

export default useVoiceInput;

