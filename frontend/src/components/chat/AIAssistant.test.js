import React from "react";
import ReactDOMServer from "react-dom/server";
import AIAssistant from "./AIAssistant";
import { CHAT_TRANSLATIONS, SUGGESTED_QUESTIONS_BY_CONTEXT } from "./chatContent";
import { cleanTextForSpeech } from "../../hooks/useAudioGuidance";

describe("KisanAI Conversational AI & Multilingual Voice Assistant", () => {
  test("supports English, Hindi, Punjabi, and Dogri in chat dictionaries", () => {
    expect(CHAT_TRANSLATIONS.en).toBeDefined();
    expect(CHAT_TRANSLATIONS.hi).toBeDefined();
    expect(CHAT_TRANSLATIONS.pa).toBeDefined();
    expect(CHAT_TRANSLATIONS.doi).toBeDefined();

    expect(SUGGESTED_QUESTIONS_BY_CONTEXT["Early Blight"]).toBeDefined();
    expect(SUGGESTED_QUESTIONS_BY_CONTEXT["Late Blight"]).toBeDefined();
    expect(SUGGESTED_QUESTIONS_BY_CONTEXT["Healthy"]).toBeDefined();
    expect(SUGGESTED_QUESTIONS_BY_CONTEXT["Default"]).toBeDefined();

    // Multilingual Voice prompt keys
    ["en", "hi", "pa", "doi"].forEach((lang) => {
      expect(CHAT_TRANSLATIONS[lang].micStart).toBeDefined();
      expect(CHAT_TRANSLATIONS[lang].autoSpeakOn).toBeDefined();
      expect(CHAT_TRANSLATIONS[lang].autoSpeakOff).toBeDefined();
    });
  });

  test("cleanTextForSpeech strips markdown symbols and URLs for natural voice", () => {
    const raw = "**According to ICAR:** Spray *Mancozeb* 75% WP. Visit https://icar.gov.in for details. Safety Advisory: Consult your local KVK.";
    const cleaned = cleanTextForSpeech(raw);

    expect(cleaned).not.toContain("**");
    expect(cleaned).not.toContain("https://");
    expect(cleaned).not.toContain("Safety Advisory:");
    expect(cleaned).toContain("According to ICAR: Spray Mancozeb 75% WP.");
  });

  test("renders general agronomy mode when no scan has been performed", () => {
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={null} defaultLang="en" />);

    expect(html).toContain("Crop: Potato");
    expect(html).toContain("General Agronomy Mode");
    expect(html).toContain("Auto-Speak: ON");
  });

  test("renders Hindi mode when defaultLang is hi", () => {
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={null} defaultLang="hi" />);

    expect(html).toContain("फसल: आलू");
    expect(html).toContain("सामान्य कृषि मोड");
    expect(html).toContain("आवाज़: चालू");
  });

  test("renders context-aware banner when an Early Blight scan is active", () => {
    const mockScan = {
      prediction: "Early Blight",
      confidence: 0.985,
    };
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={mockScan} defaultLang="en" />);

    expect(html).toContain("Crop: Potato");
    expect(html).toContain("Early Blight");
    expect(html).toContain("98.5%");
  });

  test("renders context-aware banner when a Late Blight scan is active", () => {
    const mockScan = {
      prediction: "Late Blight",
      confidence: 0.992,
    };
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={mockScan} defaultLang="en" />);

    expect(html).toContain("Crop: Potato");
    expect(html).toContain("Late Blight");
    expect(html).toContain("99.2%");
  });

  test("renders context-aware banner when a Healthy scan is active", () => {
    const mockScan = {
      prediction: "Healthy",
      confidence: 0.997,
    };
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={mockScan} defaultLang="en" />);

    expect(html).toContain("Crop: Potato");
    expect(html).toContain("Healthy");
    expect(html).toContain("99.7%");
  });

  test("renders voice microphone button, auto-speak toggle, and suggested questions", () => {
    const html = ReactDOMServer.renderToString(<AIAssistant latestScan={null} defaultLang="en" />);

    expect(html).toContain("Auto-Speak: ON");
    expect(html).toContain("New Chat");
    expect(html).toContain("Suggested Questions for You");
  });
});
