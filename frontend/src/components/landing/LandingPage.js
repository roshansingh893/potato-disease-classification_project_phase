import React from "react";
import HeroSection from "./HeroSection";
import TrustValueSection from "./TrustValueSection";
import HowItWorksSection from "./HowItWorksSection";
import DiseaseInfoSection from "./DiseaseInfoSection";
import AIAssistantPromoSection from "./AIAssistantPromoSection";
import AccessibilitySection from "./AccessibilitySection";
import FinalCTASection from "./FinalCTASection";

export const LandingPage = ({ onScanClick }) => {
  const handleScrollToAI = () => {
    const el = document.getElementById("ai-assistant-section");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div>
      {/* 1. Hero Section */}
      <HeroSection onScanClick={onScanClick} onExploreAIClick={handleScrollToAI} />

      {/* 2. Trust / Value Section */}
      <TrustValueSection
        onScanClick={onScanClick}
        onLearnMoreClick={(id) => {
          if (id === "multilingual") handleScrollToAI();
        }}
      />

      {/* 3. How It Works Section */}
      <HowItWorksSection />

      {/* 4. Disease Information Section */}
      <DiseaseInfoSection onScanClick={onScanClick} />

      {/* 5. AI Assistant Promotion Section */}
      <AIAssistantPromoSection onScanClick={onScanClick} />

      {/* 6. Accessibility Section */}
      <AccessibilitySection />

      {/* 7. Final Call-to-Action Section */}
      <FinalCTASection onScanClick={onScanClick} />
    </div>
  );
};

export default LandingPage;
