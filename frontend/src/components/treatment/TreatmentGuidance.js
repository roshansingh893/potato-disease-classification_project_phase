import React, { useState, useEffect } from "react";
import { Container, Box, makeStyles } from "@material-ui/core";

import TreatmentHeader from "./TreatmentHeader";
import DiseaseOverviewCard from "./DiseaseOverviewCard";
import NextStepsChecklist from "./NextStepsChecklist";
import SafeAgriculturalAdvisory from "./SafeAgriculturalAdvisory";
import ExpertHelpSection from "./ExpertHelpSection";
import useAudioGuidance from "../../hooks/useAudioGuidance";
import { DISEASE_GUIDANCE } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  pageContainer: {
    paddingTop: "32px",
    paddingBottom: "80px",
  },
}));

export const TreatmentGuidance = ({
  initialDisease = "Early Blight",
  onNavigateTab,
}) => {
  const classes = useStyles();

  // Normalize initial disease if needed
  const validCondition =
    initialDisease === "Late Blight" || initialDisease === "Healthy"
      ? initialDisease
      : "Early Blight";

  const [selectedDisease, setSelectedDisease] = useState(validCondition);
  const [currentLang, setCurrentLang] = useState("hi"); // Default to Hindi for rural Indian farmers

  const {
    speak,
    stop,
    isPlaying,
    currentTrackId,
    isSupported: audioSupported,
  } = useAudioGuidance();

  // Update selected disease when initialDisease prop changes from a fresh scan
  useEffect(() => {
    if (initialDisease && (initialDisease === "Early Blight" || initialDisease === "Late Blight" || initialDisease === "Healthy")) {
      setSelectedDisease(initialDisease);
    }
  }, [initialDisease]);

  // Stop active speech playback if user changes disease condition or language
  const handleDiseaseChange = (newDisease) => {
    stop();
    setSelectedDisease(newDisease);
  };

  const handleLanguageChange = (newLang) => {
    stop();
    const code =
      typeof newLang === "object" && newLang !== null && newLang.code
        ? newLang.code
        : typeof newLang === "string"
        ? newLang
        : "en";
    const cleanCode = (!code || code === "[object Object]") ? "en" : String(code).toLowerCase().trim();
    setCurrentLang(cleanCode);
    try {
      localStorage.setItem("kisanai_language", cleanCode);
    } catch (e) {}
  };

  // Toggle main summary audio narration
  const handleToggleAudio = () => {
    const diseaseData = DISEASE_GUIDANCE[selectedDisease] || DISEASE_GUIDANCE["Early Blight"];
    const localized = diseaseData.translations[currentLang] || diseaseData.translations.en;
    speak(localized.audioSummary, currentLang, "summary");
  };

  return (
    <Container maxWidth="xl" className={classes.pageContainer}>
      {/* 1. Header with Condition Switcher, Language Selector, and Audio Control */}
      <TreatmentHeader
        selectedDisease={selectedDisease}
        onDiseaseChange={handleDiseaseChange}
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        isAudioPlaying={isPlaying && currentTrackId === "summary"}
        onToggleAudio={handleToggleAudio}
        audioSupported={audioSupported}
      />

      {/* 2. Visual Disease Overview Card (Leaf Photo, Symptoms, Conditions, Call Thresholds) */}
      <DiseaseOverviewCard
        selectedDisease={selectedDisease}
        currentLang={currentLang}
      />

      {/* 3. Numbered Visual Action Cards ("Your Next Steps") with Audio & Checkboxes */}
      <NextStepsChecklist
        selectedDisease={selectedDisease}
        currentLang={currentLang}
        onSpeak={speak}
        isPlaying={isPlaying}
        currentTrackId={currentTrackId}
        audioSupported={audioSupported}
      />

      {/* 4. Safe Agricultural Advisory (Cultural Hygiene vs Chemical Regulations) */}
      <SafeAgriculturalAdvisory
        selectedDisease={selectedDisease}
        currentLang={currentLang}
      />

      {/* 5. Expert Assistance & Toll-Free Indian Extension Contacts */}
      <ExpertHelpSection
        currentLang={currentLang}
        onNavigateTab={onNavigateTab}
      />
    </Container>
  );
};

export default TreatmentGuidance;

