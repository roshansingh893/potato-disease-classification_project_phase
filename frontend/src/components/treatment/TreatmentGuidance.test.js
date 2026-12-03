import React from "react";
import ReactDOMServer from "react-dom/server";
import TreatmentGuidance from "./TreatmentGuidance";
import TreatmentHeader from "./TreatmentHeader";
import DiseaseOverviewCard from "./DiseaseOverviewCard";
import NextStepsChecklist from "./NextStepsChecklist";
import SafeAgriculturalAdvisory from "./SafeAgriculturalAdvisory";
import ExpertHelpSection from "./ExpertHelpSection";
import { SUPPORTED_LANGUAGES, UI_TRANSLATIONS, DISEASE_GUIDANCE } from "../../data/guidanceContent";

describe("KisanAI Disease Treatment & Farming Guidance", () => {
  test("supports English, Hindi, Punjabi, and Dogri in data dictionaries", () => {
    const codes = SUPPORTED_LANGUAGES.map((l) => l.code);
    expect(codes).toContain("en");
    expect(codes).toContain("hi");
    expect(codes).toContain("pa");
    expect(codes).toContain("doi");

    ["Early Blight", "Late Blight", "Healthy"].forEach((condition) => {
      const translations = DISEASE_GUIDANCE[condition].translations;
      expect(translations.en).toBeDefined();
      expect(translations.hi).toBeDefined();
      expect(translations.pa).toBeDefined();
      expect(translations.doi).toBeDefined();
    });
  });

  test("renders TreatmentGuidance page cleanly for Early Blight", () => {
    const html = ReactDOMServer.renderToString(
      <TreatmentGuidance initialDisease="Early Blight" />
    );

    // Header & Condition Switcher
    expect(html).toContain("Early Blight");
    expect(html).toContain("अगेती झुलसा");
    expect(html).toContain("Late Blight");
    expect(html).toContain("Healthy");

    // Symptoms & Next Steps
    expect(html).toContain("Alternaria solani");
    expect(html).toContain("1800-180-1551");
    expect(html).toContain("केवीके");
  });

  test("renders TreatmentGuidance page cleanly for Late Blight", () => {
    const html = ReactDOMServer.renderToString(
      <TreatmentGuidance initialDisease="Late Blight" />
    );

    expect(html).toContain("Phytophthora infestans");
    expect(html).toContain("Late Blight");
    expect(html).toContain("पछेती झुलसा");
  });

  test("renders TreatmentGuidance page cleanly for Healthy crops", () => {
    const html = ReactDOMServer.renderToString(
      <TreatmentGuidance initialDisease="Healthy" />
    );

    expect(html).toContain("Solanum tuberosum");
    expect(html).toContain("निरोग");
  });

  test("renders TreatmentHeader with audio controls and condition pills", () => {
    const html = ReactDOMServer.renderToString(
      <TreatmentHeader
        selectedDisease="Early Blight"
        onDiseaseChange={() => {}}
        currentLang="en"
        onLanguageChange={() => {}}
        isAudioPlaying={false}
        onToggleAudio={() => {}}
        audioSupported={true}
      />
    );

    expect(html).toContain("Disease Treatment");
    expect(html).toContain("Farming Guidance");
    expect(html).toContain("Current Crop Condition");
    expect(html).toContain("Listen to Summary");
  });

  test("renders NextStepsChecklist with 4 numbered action cards", () => {
    const html = ReactDOMServer.renderToString(
      <NextStepsChecklist
        selectedDisease="Early Blight"
        currentLang="en"
        onSpeak={() => {}}
        isPlaying={false}
        currentTrackId={null}
        audioSupported={true}
      />
    );

    expect(html).toContain("Your Next Steps");
    expect(html).toContain("Prune Infected Lower Leaves");
    expect(html).toContain("Switch to Furrow or Drip Irrigation");
    expect(html).toContain("Disinfect Field Cutting Tools");
    expect(html).toContain("Plan Crop Rotation for Next Season");
  });

  test("renders SafeAgriculturalAdvisory separating cultural hygiene from verified chemical notices", () => {
    const html = ReactDOMServer.renderToString(
      <SafeAgriculturalAdvisory selectedDisease="Early Blight" currentLang="en" />
    );

    expect(html).toContain("Cultural");
    expect(html).toContain("Preventive Field Hygiene");
    expect(html).toContain("Safe Chemical Advisory");
    expect(html).toContain("Regulation");
    expect(html).toContain("Important Safety Notice");
    expect(html).toContain("Central Potato Research Institute");
  });

  test("renders ExpertHelpSection with official toll-free KCC 1800-180-1551 and ICAR KVK portal", () => {
    const html = ReactDOMServer.renderToString(
      <ExpertHelpSection currentLang="en" onNavigateTab={() => {}} />
    );

    expect(html).toContain("Kisan Call Center (KCC)");
    expect(html).toContain("1800-180-1551");
    expect(html).toContain("Locate Nearby KVK");
    expect(html).toContain("https://kvk.icar.gov.in");
    expect(html).toContain("Talk to KisanAI");
  });
});
