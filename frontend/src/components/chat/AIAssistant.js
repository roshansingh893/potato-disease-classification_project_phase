import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Box,
  Typography,
  TextField,
  IconButton,
  Tooltip,
  CircularProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  makeStyles,
} from "@material-ui/core";
import SendIcon from "@material-ui/icons/Send";
import RefreshIcon from "@material-ui/icons/Refresh";
import VolumeUpIcon from "@material-ui/icons/VolumeUp";
import StopIcon from "@material-ui/icons/Stop";
import MicIcon from "@material-ui/icons/Mic";
import MicOffIcon from "@material-ui/icons/MicOff";
import RecordVoiceOverIcon from "@material-ui/icons/RecordVoiceOver";
import VoiceOverOffIcon from "@material-ui/icons/VoiceOverOff";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";
import WarningIcon from "@material-ui/icons/Warning";
import ErrorOutlineIcon from "@material-ui/icons/ErrorOutline";
import EcoIcon from "@material-ui/icons/Eco";
import FileCopyIcon from "@material-ui/icons/FileCopy";
import CheckIcon from "@material-ui/icons/Check";
import ArrowDownwardIcon from "@material-ui/icons/ArrowDownward";
import CloseIcon from "@material-ui/icons/Close";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import LanguageSelector from "../common/LanguageSelector";
import SecondaryButton from "../common/SecondaryButton";
import useAudioGuidance from "../../hooks/useAudioGuidance";
import useVoiceInput from "../../hooks/useVoiceInput";
import {
  CHAT_TRANSLATIONS,
  SUGGESTED_QUESTIONS_BY_CONTEXT,
} from "./chatContent";
import kisanLogo from "../../assets/images/kisan_logo.jpg";

const axios = require("axios").default;

const useStyles = makeStyles((theme) => ({
  pageContainer: {
    paddingTop: "20px",
    paddingBottom: "36px",
    maxWidth: "1140px",
    display: "flex",
    flexDirection: "column",
  },
  contextBanner: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "14px 20px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    marginBottom: "14px",
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
  },
  contextMeta: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "10px",
  },
  cropBadge: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.darkest,
    fontWeight: 700,
    fontSize: "0.825rem",
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    border: `1px solid ${colors.secondary.light}`,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  diseaseBadgeWarning: {
    backgroundColor: "rgba(224, 122, 95, 0.12)",
    color: colors.status.warning,
    fontWeight: 700,
    fontSize: "0.825rem",
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    border: "1px solid rgba(224, 122, 95, 0.3)",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  diseaseBadgeDanger: {
    backgroundColor: "rgba(189, 43, 43, 0.12)",
    color: colors.status.danger,
    fontWeight: 700,
    fontSize: "0.825rem",
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    border: "1px solid rgba(189, 43, 43, 0.3)",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  diseaseBadgeHealthy: {
    backgroundColor: "rgba(45, 106, 79, 0.12)",
    color: colors.status.healthy,
    fontWeight: 700,
    fontSize: "0.825rem",
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    border: "1px solid rgba(45, 106, 79, 0.3)",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  generalBadge: {
    backgroundColor: "rgba(108, 117, 125, 0.08)",
    color: colors.text.secondary,
    fontWeight: 600,
    fontSize: "0.825rem",
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    border: `1px solid ${colors.border.subtle}`,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  chatWindow: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xxl,
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.elevated,
    display: "flex",
    flexDirection: "column",
    height: "calc(100vh - 210px)",
    minHeight: "560px",
    maxHeight: "780px",
    overflow: "hidden",
    position: "relative",
  },
  messagesArea: {
    flex: "1 1 0%",
    minHeight: 0,
    overflowY: "auto",
    overflowAnchor: "none", // CRITICAL: disables browser's automatic scroll anchoring algorithm
    overscrollBehavior: "contain", // CRITICAL: prevents scroll wheel events from bubbling to page window
    padding: "20px 24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    background: "linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)",
    scrollBehavior: "auto",
    "&::-webkit-scrollbar": {
      width: "6px",
    },
    "&::-webkit-scrollbar-thumb": {
      backgroundColor: "rgba(0, 0, 0, 0.12)",
      borderRadius: "3px",
    },
    "&::-webkit-scrollbar-track": {
      backgroundColor: "transparent",
    },
  },
  userBubbleRow: {
    display: "flex",
    justifyContent: "flex-end",
    paddingLeft: "40px",
  },
  userBubble: {
    backgroundColor: colors.primary.dark,
    color: "#ffffff",
    borderRadius: "20px 20px 4px 20px",
    padding: "14px 18px",
    maxWidth: "80%",
    boxShadow: "0 2px 10px rgba(27, 67, 50, 0.15)",
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    lineHeight: 1.5,
    wordBreak: "break-word",
  },
  aiBubbleRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    justifyContent: "flex-start",
    paddingRight: "20px",
  },
  aiAvatar: {
    width: "42px",
    height: "42px",
    borderRadius: borderRadius.pill,
    objectFit: "cover",
    border: `2px solid ${colors.secondary.light}`,
    boxShadow: "0 2px 8px rgba(82, 183, 136, 0.25)",
    flexShrink: 0,
    marginTop: "2px",
  },
  aiBubbleContent: {
    maxWidth: "88%",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  aiCard: {
    backgroundColor: "#ffffff",
    borderRadius: "18px 18px 18px 6px",
    padding: "16px 20px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: "0 3px 12px rgba(0, 0, 0, 0.04)",
    color: colors.text.primary,
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    lineHeight: 1.65,
    wordBreak: "break-word",
    transition: "border-color 0.2s ease",
  },
  aiCardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "10px",
    paddingBottom: "8px",
    borderBottom: `1px solid ${colors.border.subtle}`,
  },
  aiSenderMeta: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },
  aiSenderName: {
    fontWeight: 700,
    fontSize: "0.85rem",
    color: colors.primary.darkest,
  },
  verifiedPill: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    border: `1px solid ${colors.secondary.light}`,
    borderRadius: borderRadius.pill,
    padding: "2px 8px",
    fontSize: "0.7rem",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
  },
  cardActionButtons: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  actionSmallBtn: {
    backgroundColor: "rgba(0, 0, 0, 0.03)",
    border: `1px solid ${colors.border.subtle}`,
    borderRadius: borderRadius.pill,
    padding: "3px 8px",
    color: colors.text.secondary,
    fontSize: "0.725rem",
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: colors.secondary.surface,
      borderColor: colors.secondary.light,
      color: colors.primary.darkest,
    },
  },
  actionSmallBtnActive: {
    backgroundColor: "rgba(189, 43, 43, 0.08)",
    borderColor: colors.status.danger,
    color: colors.status.danger,
  },
  cursorBlink: {
    display: "inline-block",
    width: "7px",
    height: "16px",
    backgroundColor: colors.primary.main,
    marginLeft: "4px",
    verticalAlign: "middle",
    borderRadius: "2px",
    animation: "$blink 0.8s infinite",
  },
  "@keyframes blink": {
    "0%, 100%": { opacity: 1 },
    "50%": { opacity: 0 },
  },
  sourcesAccordion: {
    backgroundColor: "rgba(82, 183, 136, 0.05)",
    border: `1px solid rgba(82, 183, 136, 0.25)`,
    borderRadius: `${borderRadius.md} !important`,
    boxShadow: "none",
    "&:before": {
      display: "none",
    },
  },
  sourcesSummary: {
    minHeight: "36px !important",
    padding: "0 12px",
    "& .MuiAccordionSummary-content": {
      margin: "6px 0",
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
  },
  sourceItem: {
    padding: "6px 0",
    borderBottom: `1px dashed ${colors.border.subtle}`,
    "&:last-child": {
      borderBottom: "none",
    },
  },
  sourceTitle: {
    fontWeight: 700,
    fontSize: "0.8rem",
    color: colors.primary.darkest,
  },
  sourceMeta: {
    fontSize: "0.75rem",
    color: colors.text.secondary,
  },
  thinkingBubble: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 18px",
    backgroundColor: colors.secondary.surface,
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
    fontSize: "0.825rem",
    color: colors.primary.darkest,
    fontWeight: 600,
    width: "fit-content",
    boxShadow: shadows.subtle,
  },
  stopButtonRow: {
    display: "flex",
    justifyContent: "center",
    padding: "8px 0 4px 0",
  },
  stopButton: {
    backgroundColor: "#ffffff",
    border: `1.5px solid ${colors.status.danger}`,
    color: colors.status.danger,
    borderRadius: borderRadius.pill,
    padding: "5px 16px",
    fontSize: "0.8rem",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 2px 8px rgba(189, 43, 43, 0.15)",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "rgba(189, 43, 43, 0.08)",
      transform: "translateY(-1px)",
    },
  },
  scrollBottomFloatingBtn: {
    position: "absolute",
    bottom: "165px",
    right: "24px",
    zIndex: 10,
    backgroundColor: colors.primary.darkest,
    color: "#ffffff",
    border: "none",
    borderRadius: borderRadius.pill,
    padding: "6px 14px",
    fontSize: "0.75rem",
    fontWeight: 700,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    boxShadow: "0 4px 14px rgba(0, 0, 0, 0.25)",
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: colors.primary.main,
      transform: "translateY(-2px)",
    },
  },
  suggestedArea: {
    padding: "10px 20px",
    borderTop: `1px solid ${colors.border.subtle}`,
    backgroundColor: "rgba(248, 249, 250, 0.95)",
    flexShrink: 0,
  },
  suggestedHeading: {
    fontSize: "0.75rem",
    fontWeight: 700,
    color: colors.text.muted,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: "8px",
  },
  chipsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "8px",
    maxHeight: "72px",
    overflowY: "auto",
  },
  suggestedChip: {
    backgroundColor: "#ffffff",
    border: `1px solid ${colors.border.light}`,
    color: colors.text.primary,
    fontSize: "0.8rem",
    fontWeight: 600,
    borderRadius: borderRadius.pill,
    padding: "5px 14px",
    cursor: "pointer",
    transition: "all 0.2s ease",
    boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
    "&:hover": {
      backgroundColor: colors.secondary.surface,
      borderColor: colors.secondary.light,
      color: colors.primary.darkest,
      transform: "translateY(-1px)",
      boxShadow: "0 3px 8px rgba(82, 183, 136, 0.2)",
    },
  },
  voiceIndicatorBar: {
    padding: "10px 20px",
    backgroundColor: "rgba(189, 43, 43, 0.08)",
    borderTop: "1.5px solid rgba(189, 43, 43, 0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    color: colors.status.danger,
    fontSize: "0.85rem",
    fontWeight: 600,
    flexShrink: 0,
  },
  voiceListeningPulse: {
    display: "inline-block",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    backgroundColor: colors.status.danger,
    marginRight: "10px",
    animation: "$pulse 1.2s infinite ease-in-out",
  },
  "@keyframes pulse": {
    "0%": { transform: "scale(0.8)", opacity: 0.5 },
    "50%": { transform: "scale(1.4)", opacity: 1 },
    "100%": { transform: "scale(0.8)", opacity: 0.5 },
  },
  inputArea: {
    padding: "12px 20px",
    borderTop: `1.5px solid ${colors.border.subtle}`,
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flexShrink: 0,
  },
  inputField: {
    flexGrow: 1,
    "& .MuiOutlinedInput-root": {
      borderRadius: borderRadius.pill,
      backgroundColor: "#fbfaf7",
      fontSize: "0.95rem",
      "&:hover fieldset": {
        borderColor: colors.secondary.light,
      },
      "&.Mui-focused fieldset": {
        borderColor: colors.primary.main,
      },
    },
  },
  micButton: {
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.darkest,
    border: `1.5px solid ${colors.secondary.light}`,
    transition: "all 0.25s ease",
    "&:hover": {
      backgroundColor: colors.secondary.light,
      color: "#ffffff",
      transform: "scale(1.05)",
    },
  },
  micButtonActive: {
    backgroundColor: colors.status.danger,
    color: "#ffffff",
    borderColor: colors.status.danger,
    animation: "$pulseMic 1.4s infinite ease-in-out",
    "&:hover": {
      backgroundColor: "#a02020",
    },
  },
  "@keyframes pulseMic": {
    "0%": { boxShadow: "0 0 0 0 rgba(189, 43, 43, 0.5)" },
    "70%": { boxShadow: "0 0 0 12px rgba(189, 43, 43, 0)" },
    "100%": { boxShadow: "0 0 0 0 rgba(189, 43, 43, 0)" },
  },
  sendButton: {
    width: "46px",
    height: "46px",
    borderRadius: "50%",
    backgroundColor: colors.primary.main,
    color: "#ffffff",
    boxShadow: "0 3px 10px rgba(45, 106, 79, 0.25)",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: colors.primary.dark,
      transform: "scale(1.05)",
    },
    "&:disabled": {
      backgroundColor: "rgba(0, 0, 0, 0.12)",
      color: "rgba(0, 0, 0, 0.26)",
    },
  },
  autoSpeakBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontSize: "0.8rem",
    fontWeight: 700,
    cursor: "pointer",
    border: "1.5px solid transparent",
    transition: "all 0.2s ease",
    userSelect: "none",
  },
  autoSpeakBadgeOn: {
    backgroundColor: "rgba(45, 106, 79, 0.12)",
    color: colors.primary.darkest,
    borderColor: colors.primary.main,
  },
  autoSpeakBadgeOff: {
    backgroundColor: "rgba(108, 117, 125, 0.1)",
    color: colors.text.muted,
    borderColor: colors.border.subtle,
  },
  errorBanner: {
    margin: "10px 20px",
    padding: "10px 16px",
    backgroundColor: "rgba(189, 43, 43, 0.08)",
    border: `1.5px solid rgba(189, 43, 43, 0.3)`,
    borderRadius: borderRadius.md,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    color: colors.status.danger,
    fontSize: "0.85rem",
    gap: "12px",
    flexShrink: 0,
  },
  disclaimer: {
    marginTop: "12px",
    padding: "10px 16px",
    backgroundColor: "rgba(248, 249, 250, 0.8)",
    borderRadius: borderRadius.lg,
    border: `1px solid ${colors.border.subtle}`,
    fontSize: "0.775rem",
    color: colors.text.secondary,
    lineHeight: 1.5,
    textAlign: "center",
  },
  bulletDot: {
    display: "inline-block",
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    backgroundColor: colors.primary.main,
    marginRight: "8px",
    verticalAlign: "middle",
  },
}));

export const AIAssistant = ({ latestScan = null, defaultLang = "en" }) => {
  const classes = useStyles();

  // Persistent language preference across reloads
  const [currentLang, setCurrentLang] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("kisanai_language");
        if (stored && stored !== "[object Object]") {
          if (stored.startsWith("{")) {
            const parsed = JSON.parse(stored);
            if (parsed && parsed.code) return String(parsed.code).toLowerCase().trim();
          }
          return String(stored).toLowerCase().trim();
        }
      } catch (e) {}
    }
    return defaultLang || "en";
  });

  // Sync when language changes across other components
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const stored = localStorage.getItem("kisanai_language");
        if (stored && stored !== "[object Object]") {
          const code = stored.startsWith("{") ? (JSON.parse(stored).code || "en") : stored;
          if (code && code !== currentLang) {
            setCurrentLang(String(code).toLowerCase().trim());
          }
        }
      } catch (e) {}
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [currentLang]);

  const ui = CHAT_TRANSLATIONS[currentLang] || CHAT_TRANSLATIONS.en;

  // Active diagnosed disease context
  const detectedDisease = latestScan ? latestScan.prediction : null;
  const confidenceScore = latestScan
    ? latestScan.confidence > 1
      ? latestScan.confidence
      : (latestScan.confidence * 100).toFixed(1)
    : null;

  // Auto-speak voice assistant toggle (Enabled by default for farmers)
  const [autoSpeak, setAutoSpeak] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("kisanai_auto_speak");
      if (stored !== null) return stored === "true";
    }
    return true; // Enabled by default
  });

  const toggleAutoSpeak = () => {
    const nextVal = !autoSpeak;
    setAutoSpeak(nextVal);
    if (!nextVal) stop();
    try {
      localStorage.setItem("kisanai_auto_speak", String(nextVal));
    } catch (e) {}
  };

  const handleLanguageChange = (newLang) => {
    let langCode = "en";
    if (typeof newLang === "string") {
      langCode = newLang;
    } else if (newLang && typeof newLang === "object") {
      langCode = newLang.code || newLang.name || "en";
    }
    const cleanCode = (!langCode || langCode === "[object Object]") ? "en" : String(langCode).toLowerCase().trim();
    setCurrentLang(cleanCode);
    try {
      localStorage.setItem("kisanai_language", cleanCode);
    } catch (e) {}
  };

  // Initial welcome greeting
  const [messages, setMessages] = useState(() => [
    {
      id: "msg-welcome",
      sender: "kisanai",
      text: (CHAT_TRANSLATIONS[currentLang] || CHAT_TRANSLATIONS.en).welcomeMessage(detectedDisease),
      sources: [],
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorState, setErrorState] = useState(null);
  const [copiedMessageId, setCopiedMessageId] = useState(null);
  const [showScrollBottom, setShowScrollBottom] = useState(false);

  // Dedicated container scroll ref (never scrolls the outer window!)
  const messagesContainerRef = useRef(null);
  const userScrolledUpRef = useRef(false);
  const scrollRafRef = useRef(null);
  const abortControllerRef = useRef(null);
  const lastUserMessageRef = useRef("");

  const {
    speak,
    stop,
    isPlaying,
    currentTrackId,
    isSupported: audioSupported,
  } = useAudioGuidance();

  const {
    isListening,
    startListening,
    stopListening,
    cancelListening,
    error: voiceError,
    setError: setVoiceError,
  } = useVoiceInput();

  // Detect when user manually scrolls up inside the container
  const handleContainerScroll = () => {
    const el = messagesContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const isAtBottom = distanceFromBottom <= 60;
    userScrolledUpRef.current = !isAtBottom;
    setShowScrollBottom(!isAtBottom);
  };

  // Scroll ONLY the messages container (never causes window jumping!)
  // Throttled with requestAnimationFrame for smooth display refresh
  const scrollContainerToBottom = (force = false) => {
    const el = messagesContainerRef.current;
    if (!el) return;
    if (force || !userScrolledUpRef.current) {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      scrollRafRef.current = window.requestAnimationFrame(() => {
        if (el && (force || !userScrolledUpRef.current)) {
          el.scrollTop = el.scrollHeight;
        }
      });
    }
  };

  // Update initial welcome message if language changes and only welcome message exists
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === "msg-welcome") {
        return [
          {
            id: "msg-welcome",
            sender: "kisanai",
            text: (CHAT_TRANSLATIONS[currentLang] || CHAT_TRANSLATIONS.en).welcomeMessage(detectedDisease),
            sources: [],
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ];
      }
      return prev;
    });
  }, [currentLang, detectedDisease]);

  const handleVoiceToggle = () => {
    setVoiceError(null);
    if (isListening) {
      stopListening();
    } else {
      stop(); // Stop any speech playback before listening
      startListening(currentLang, (liveTranscript) => {
        setInputMessage(liveTranscript);
      });
    }
  };

  const handleStopGenerating = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setLoading(false);
  };

  const handleCopyText = (text, id) => {
    if (!text) return;
    try {
      navigator.clipboard.writeText(text);
      setCopiedMessageId(id);
      setTimeout(() => setCopiedMessageId(null), 2000);
    } catch (e) {
      console.warn("Could not copy to clipboard:", e);
    }
  };

  const handleSendMessage = async (textToSend, isRetry = false) => {
    const text = (textToSend || inputMessage).trim();
    if (!text || loading) return;

    if (isListening) {
      stopListening();
    }
    stop(); // stop any active speech playback
    setErrorState(null);

    lastUserMessageRef.current = text;

    const userMsgId = `user-${Date.now()}`;
    const userMessage = {
      id: userMsgId,
      sender: "user",
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    if (!isRetry) {
      setMessages((prev) => [...prev, userMessage]);
      setInputMessage("");
    }

    setLoading(true);

    // Reset user scroll position on fresh user message
    userScrolledUpRef.current = false;
    setTimeout(() => scrollContainerToBottom(true), 30);

    const rawApiUrl = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000";
    const baseApiUrl = rawApiUrl.replace(/\/predict\/?$/, "").replace(/\/+$/, "");

    const rawLang =
      typeof currentLang === "object" && currentLang !== null
        ? currentLang.code || "en"
        : currentLang || "en";
    const cleanLang =
      !rawLang || rawLang === "[object Object]"
        ? "en"
        : String(rawLang).toLowerCase().trim();

    const payload = {
      message: text,
      language: cleanLang,
      crop: "Potato",
      detected_disease: detectedDisease,
      confidence: latestScan && typeof latestScan.confidence === "number" ? latestScan.confidence : null,
      conversation_history: messages
        .filter((m) => m && m.text && typeof m.text === "string" && m.text.trim())
        .slice(-6)
        .map((m) => ({
          sender: m.sender || "user",
          text: m.text.trim(),
        })),
    };

    const aiMsgId = `ai-${Date.now()}`;
    let streamedText = "";
    let finalSources = [];
    let streamSuccess = false;

    const controller = new AbortController();
    abortControllerRef.current = controller;

    // Try Server-Sent Events (SSE) streaming first
    try {
      const response = await fetch(`${baseApiUrl}/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (response.ok && response.body) {
        streamSuccess = true;
        setMessages((prev) => [
          ...prev,
          {
            id: aiMsgId,
            sender: "kisanai",
            text: "",
            isStreaming: true,
            sources: [],
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          },
        ]);

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() || "";

          for (const line of lines) {
            const trimmed = line.trim();
            if (trimmed.startsWith("data:")) {
              const jsonStr = trimmed.replace(/^data:\s*/, "");
              if (!jsonStr) continue;
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed.token) {
                  streamedText += parsed.token;
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === aiMsgId ? { ...m, text: streamedText, isStreaming: true } : m
                    )
                  );
                  // Container-only smooth scroll
                  scrollContainerToBottom(false);
                }
                if (parsed.done) {
                  finalSources = parsed.sources || [];
                  setMessages((prev) =>
                    prev.map((m) =>
                      m.id === aiMsgId
                        ? { ...m, isStreaming: false, sources: finalSources, mode: parsed.mode }
                        : m
                    )
                  );
                }
              } catch (e) {}
            }
          }
        }
      }
    } catch (streamErr) {
      if (streamErr.name !== "AbortError") {
        console.warn("SSE stream interrupted, falling back to REST:", streamErr);
      }
      streamSuccess = false;
    }

    // Fallback to standard POST /chat if streaming was not successful
    if (!streamSuccess || !streamedText) {
      try {
        const res = await axios.post(`${baseApiUrl}/chat`, payload);
        const data = res.data;
        streamedText = data.reply || "";
        finalSources = data.sources || [];

        const aiMessage = {
          id: aiMsgId,
          sender: "kisanai",
          text: streamedText,
          isStreaming: false,
          sources: finalSources,
          mode: data.mode,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        setMessages((prev) => {
          const filtered = prev.filter((m) => m.id !== aiMsgId);
          return [...filtered, aiMessage];
        });
        scrollContainerToBottom(false);
      } catch (restErr) {
        console.error("Chat error:", restErr);
        setErrorState(ui.errorNetwork);
        setLoading(false);
        return;
      }
    }

    setLoading(false);
    scrollContainerToBottom(false);

    // Auto-Speak voice response if enabled
    if (autoSpeak && streamedText) {
      setTimeout(() => {
        speak(streamedText, currentLang, aiMsgId);
      }, 100);
    }
  };

  const handleRetry = () => {
    const text = lastUserMessageRef.current;
    if (!text) return;
    setErrorState(null);
    handleSendMessage(text, true);
  };

  const handleNewConversation = () => {
    stop();
    if (isListening) stopListening();
    if (abortControllerRef.current) abortControllerRef.current.abort();
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: "kisanai",
        text: ui.welcomeMessage(detectedDisease),
        sources: [],
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
    setErrorState(null);
  };

  const getSuggestedQuestions = () => {
    const contextKey = detectedDisease || "Default";
    const setForContext =
      SUGGESTED_QUESTIONS_BY_CONTEXT[contextKey] ||
      SUGGESTED_QUESTIONS_BY_CONTEXT.Default;
    return setForContext[currentLang] || setForContext.en || [];
  };

  const renderDiseaseBadge = () => {
    if (!detectedDisease) {
      return (
        <span className={classes.generalBadge}>
          <EcoIcon style={{ fontSize: 16, color: colors.status.healthy }} />
          {ui.noScanContext}
        </span>
      );
    }
    if (detectedDisease === "Early Blight") {
      return (
        <span className={classes.diseaseBadgeWarning}>
          <WarningIcon style={{ fontSize: 16 }} />
          {ui.recentDiagnosis} <strong>Early Blight</strong> {`(${confidenceScore}%)`}
        </span>
      );
    }
    if (detectedDisease === "Late Blight") {
      return (
        <span className={classes.diseaseBadgeDanger}>
          <ErrorOutlineIcon style={{ fontSize: 16 }} />
          {ui.recentDiagnosis} <strong>Late Blight</strong> {`(${confidenceScore}%)`}
        </span>
      );
    }
    return (
      <span className={classes.diseaseBadgeHealthy}>
        <EcoIcon style={{ fontSize: 16 }} />
        {ui.recentDiagnosis} <strong>Healthy</strong> {`(${confidenceScore}%)`}
      </span>
    );
  };

  // Render formatted message text with clean bolding, bullet points, and numbered steps
  const renderFormattedMessage = (rawText, isStreaming) => {
    if (!rawText) return null;
    const lines = rawText.split("\n");

    return (
      <>
        {lines.map((line, lIdx) => {
          const trimmed = line.trim();
          if (!trimmed) {
            return <span key={lIdx} style={{ display: "block", height: "8px" }} />;
          }

          const isBullet = trimmed.startsWith("- ") || trimmed.startsWith("* ");
          const isNumbered = /^\d+\.\s/.test(trimmed);
          const contentText = isBullet ? trimmed.replace(/^[-*]\s+/, "") : trimmed;

          // Parse markdown bold: **bold text**
          const parts = contentText.split(/(\*\*.*?\*\*)/g);

          return (
            <span
              key={lIdx}
              style={{
                display: "block",
                marginBottom: "6px",
                paddingLeft: isBullet || isNumbered ? "16px" : "0",
                position: "relative",
              }}
            >
              {isBullet && (
                <span
                  style={{
                    position: "absolute",
                    left: 2,
                    top: 8,
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    backgroundColor: colors.primary.main,
                  }}
                />
              )}
              {parts.map((part, pIdx) => {
                if (part.startsWith("**") && part.endsWith("**")) {
                  return (
                    <strong key={pIdx} style={{ color: colors.primary.darkest, fontWeight: 700 }}>
                      {part.slice(2, -2)}
                    </strong>
                  );
                }
                return part;
              })}
            </span>
          );
        })}
        {isStreaming && <span className={classes.cursorBlink} />}
      </>
    );
  };

  return (
    <Container maxWidth="xl" className={classes.pageContainer}>
      {/* 1. Context Banner with Language & Auto-Speak Controls */}
      <Box className={classes.contextBanner}>
        <Box className={classes.contextMeta}>
          <span className={classes.cropBadge}>
            <EcoIcon style={{ fontSize: 16 }} />
            {ui.activeCrop}
          </span>
          {renderDiseaseBadge()}
        </Box>

        <Box display="flex" alignItems="center" gap="10px" flexWrap="wrap">
          {/* Auto-Speak Toggle */}
          <Tooltip title="Toggle automatic voice speech for KisanAI answers">
            <span
              className={`${classes.autoSpeakBadge} ${
                autoSpeak ? classes.autoSpeakBadgeOn : classes.autoSpeakBadgeOff
              }`}
              onClick={toggleAutoSpeak}
              role="button"
              tabIndex={0}
            >
              {autoSpeak ? (
                <RecordVoiceOverIcon style={{ fontSize: 18, color: colors.primary.main }} />
              ) : (
                <VoiceOverOffIcon style={{ fontSize: 18 }} />
              )}
              {autoSpeak ? ui.autoSpeakOn : ui.autoSpeakOff}
            </span>
          </Tooltip>

          <LanguageSelector
            selectedCode={currentLang}
            currentLanguage={currentLang}
            onLanguageChange={handleLanguageChange}
            variant="compact"
          />

          <SecondaryButton
            size="small"
            startIcon={<RefreshIcon />}
            onClick={handleNewConversation}
          >
            {ui.newChat}
          </SecondaryButton>
        </Box>
      </Box>

      {/* 2. Main Chat Window */}
      <Box className={classes.chatWindow}>
        {/* Messages Container with scroll lock */}
        <Box
          ref={messagesContainerRef}
          onScroll={handleContainerScroll}
          className={classes.messagesArea}
        >
          {messages.map((msg) => {
            const isUser = msg.sender === "user";
            const isPlayingThis = isPlaying && currentTrackId === msg.id;
            const isCopied = copiedMessageId === msg.id;

            if (isUser) {
              return (
                <Box key={msg.id} className={classes.userBubbleRow}>
                  <Box className={classes.userBubble}>
                    <Typography variant="body1">{msg.text}</Typography>
                    <Typography
                      variant="caption"
                      style={{
                        display: "block",
                        textAlign: "right",
                        marginTop: "4px",
                        opacity: 0.8,
                        fontSize: "0.7rem",
                      }}
                    >
                      {msg.timestamp}
                    </Typography>
                  </Box>
                </Box>
              );
            }

            return (
              <Box key={msg.id} className={classes.aiBubbleRow}>
                <img
                  src={kisanLogo}
                  alt="KisanAI Avatar"
                  className={classes.aiAvatar}
                />
                <Box className={classes.aiBubbleContent}>
                  <Box className={classes.aiCard}>
                    {/* Header bar on AI Message */}
                    <Box className={classes.aiCardHeader}>
                      <Box className={classes.aiSenderMeta}>
                        <Typography className={classes.aiSenderName}>
                          KisanAI Agronomist
                        </Typography>
                        <span className={classes.verifiedPill}>
                          <VerifiedUserIcon style={{ fontSize: 13 }} />
                          ICAR-CPRI Verified
                        </span>
                      </Box>

                      {/* Top Action Buttons (Copy & Listen) */}
                      {msg.text && !msg.isStreaming && (
                        <Box className={classes.cardActionButtons}>
                          {/* Copy Button */}
                          <Tooltip title={isCopied ? "Copied!" : "Copy advice"}>
                            <button
                              type="button"
                              className={classes.actionSmallBtn}
                              onClick={() => handleCopyText(msg.text, msg.id)}
                            >
                              {isCopied ? (
                                <>
                                  <CheckIcon style={{ fontSize: 14, color: colors.status.healthy }} />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <FileCopyIcon style={{ fontSize: 14 }} />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </Tooltip>

                          {/* Listen Button */}
                          {audioSupported && (
                            <Tooltip title={isPlayingThis ? ui.stopMessage : ui.listenMessage}>
                              <button
                                type="button"
                                className={`${classes.actionSmallBtn} ${
                                  isPlayingThis ? classes.actionSmallBtnActive : ""
                                }`}
                                onClick={() => speak(msg.text, currentLang, msg.id)}
                              >
                                {isPlayingThis ? (
                                  <>
                                    <StopIcon style={{ fontSize: 14 }} />
                                    <span>{ui.stopMessage}</span>
                                  </>
                                ) : (
                                  <>
                                    <VolumeUpIcon style={{ fontSize: 14 }} />
                                    <span>{ui.listenMessage}</span>
                                  </>
                                )}
                              </button>
                            </Tooltip>
                          )}
                        </Box>
                      )}
                    </Box>

                    {/* Formatted Message Body */}
                    <Typography variant="body1" component="div">
                      {renderFormattedMessage(msg.text, msg.isStreaming) || (loading && !msg.text ? ui.thinking : "")}
                    </Typography>

                    <Typography
                      variant="caption"
                      style={{
                        display: "block",
                        marginTop: "8px",
                        color: colors.text.muted,
                        fontSize: "0.7rem",
                      }}
                    >
                      {msg.timestamp}
                    </Typography>
                  </Box>

                  {/* Supporting Verified Sources Accordion */}
                  {msg.sources && msg.sources.length > 0 && (
                    <Accordion className={classes.sourcesAccordion}>
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon style={{ fontSize: 18 }} />}
                        className={classes.sourcesSummary}
                      >
                        <VerifiedUserIcon
                          style={{ fontSize: 16, color: colors.status.healthy }}
                        />
                        <Typography
                          variant="caption"
                          style={{
                            fontWeight: 700,
                            color: colors.primary.darkest,
                          }}
                        >
                          {ui.sourcesTitle} ({msg.sources.length})
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails style={{ flexDirection: "column", padding: "8px 14px" }}>
                        {msg.sources.map((src, idx) => (
                          <Box key={idx} className={classes.sourceItem}>
                            <Typography className={classes.sourceTitle}>
                              {src.document_title}
                            </Typography>
                            <Typography className={classes.sourceMeta}>
                              {src.source_name} • {src.section} (Verified: {src.verification_date})
                            </Typography>
                          </Box>
                        ))}
                      </AccordionDetails>
                    </Accordion>
                  )}
                </Box>
              </Box>
            );
          })}

          {/* Thinking Indicator */}
          {loading && !messages.some((m) => m.isStreaming) && (
            <Box className={classes.aiBubbleRow}>
              <img
                src={kisanLogo}
                alt="KisanAI"
                className={classes.aiAvatar}
              />
              <Box className={classes.thinkingBubble}>
                <CircularProgress size={16} style={{ color: colors.primary.main }} />
                <span>{ui.thinking}</span>
              </Box>
            </Box>
          )}
        </Box>

        {/* Floating "Scroll to Bottom" Button */}
        {showScrollBottom && (
          <button
            type="button"
            className={classes.scrollBottomFloatingBtn}
            onClick={() => {
              userScrolledUpRef.current = false;
              scrollContainerToBottom(true);
              setShowScrollBottom(false);
            }}
          >
            <ArrowDownwardIcon style={{ fontSize: 16 }} />
            <span>Latest Message</span>
          </button>
        )}

        {/* Stop Generating Button */}
        {loading && (
          <Box className={classes.stopButtonRow}>
            <button
              type="button"
              className={classes.stopButton}
              onClick={handleStopGenerating}
            >
              <StopIcon style={{ fontSize: 16 }} />
              Stop Generating
            </button>
          </Box>
        )}

        {/* Error Banner with Working Retry */}
        {errorState && (
          <Box className={classes.errorBanner}>
            <Box display="flex" alignItems="center" gap="8px">
              <ErrorOutlineIcon style={{ fontSize: 18 }} />
              <span>{errorState}</span>
            </Box>
            <Box display="flex" alignItems="center" gap="8px">
              <SecondaryButton
                size="small"
                onClick={handleRetry}
              >
                {ui.retry}
              </SecondaryButton>
              <IconButton size="small" onClick={() => setErrorState(null)}>
                <CloseIcon style={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Box>
        )}

        {/* Voice Input Error Notification */}
        {voiceError && (
          <Box className={classes.errorBanner}>
            <span>{voiceError}</span>
            <SecondaryButton size="small" onClick={() => setVoiceError(null)}>
              OK
            </SecondaryButton>
          </Box>
        )}

        {/* Live Listening Wave Indicator Bar */}
        {isListening && (
          <Box className={classes.voiceIndicatorBar}>
            <Box display="flex" alignItems="center">
              <span className={classes.voiceListeningPulse} />
              <span>{ui.micListening}</span>
            </Box>
            <Box display="flex" gap="8px">
              <button
                type="button"
                className={classes.actionSmallBtn}
                onClick={stopListening}
                style={{ backgroundColor: "#ffffff" }}
              >
                {ui.micStop}
              </button>
              <button
                type="button"
                className={classes.actionSmallBtn}
                onClick={cancelListening}
                style={{ backgroundColor: "#ffffff" }}
              >
                {ui.micCancel}
              </button>
            </Box>
          </Box>
        )}

        {/* 3. Suggested Prompt Chips */}
        <Box className={classes.suggestedArea}>
          <Typography className={classes.suggestedHeading}>
            {ui.suggestedHeading}
          </Typography>
          <Box className={classes.chipsRow}>
            {getSuggestedQuestions().map((q, idx) => (
              <span
                key={idx}
                className={classes.suggestedChip}
                onClick={() => handleSendMessage(q)}
                role="button"
                tabIndex={0}
              >
                {q}
              </span>
            ))}
          </Box>
        </Box>

        {/* 4. Voice & Text Input Bar */}
        <Box className={classes.inputArea}>
          {/* Prominent Voice Microphone Button */}
          <Tooltip title={isListening ? ui.micStop : ui.micStart}>
            <IconButton
              className={`${classes.micButton} ${
                isListening ? classes.micButtonActive : ""
              }`}
              onClick={handleVoiceToggle}
              aria-label={isListening ? ui.micStop : ui.micStart}
            >
              {isListening ? (
                <MicOffIcon style={{ fontSize: 24 }} />
              ) : (
                <MicIcon style={{ fontSize: 24 }} />
              )}
            </IconButton>
          </Tooltip>

          <TextField
            fullWidth
            variant="outlined"
            size="small"
            className={classes.inputField}
            placeholder={ui.inputPlaceholder}
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            disabled={loading}
          />

          <IconButton
            className={classes.sendButton}
            onClick={() => handleSendMessage()}
            disabled={loading || !inputMessage.trim()}
            aria-label={ui.send}
          >
            <SendIcon style={{ fontSize: 20 }} />
          </IconButton>
        </Box>
      </Box>

      {/* 5. Statutory Advisory Disclaimer */}
      <Box className={classes.disclaimer}>
        <Typography variant="caption">{ui.safetyNotice}</Typography>
      </Box>
    </Container>
  );
};

export default AIAssistant;