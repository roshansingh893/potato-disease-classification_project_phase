// KisanAI - Smart Farming Assistant for Indian Farmers
import React, { useState } from "react";
import { ThemeProvider } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import { Container, Typography, Grid } from "@material-ui/core";
import CropFreeIcon from "@material-ui/icons/CropFree";

import theme from "./theme";
import { colors } from "./theme/designTokens";
import MainLayout from "./components/layout/MainLayout";
import LandingPage from "./components/landing/LandingPage";
import FarmerDashboard from "./components/dashboard/FarmerDashboard";
import DiseaseDetection from "./components/features/DiseaseDetection";
import TreatmentGuidance from "./components/treatment/TreatmentGuidance";
import AIAssistant from "./components/chat/AIAssistant";
import AIAssistantPromoSection from "./components/landing/AIAssistantPromoSection";
import ReusableCard from "./components/common/ReusableCard";
import PrimaryButton from "./components/common/PrimaryButton";
import SectionHeading from "./components/common/SectionHeading";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  // Persistent live session prediction reports (clean integration point for future PostgreSQL)
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem("kisanai_recent_reports");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const handlePredictionComplete = (newReport) => {
    setReports((prev) => {
      const updated = [newReport, ...prev];
      try {
        localStorage.setItem("kisanai_recent_reports", JSON.stringify(updated));
      } catch (e) {
        console.warn("Could not save report to localStorage:", e);
      }
      return updated;
    });
  };

  // Honest scan statistics derived only from real scans - never fabricated
  const scanStats = {
    totalScans: reports.length,
    healthyScans: reports.filter((r) => r.prediction === "Healthy").length,
    diseaseScans: reports.filter((r) => r.prediction !== "Healthy").length,
    lastScanDate: reports.length > 0 ? reports[0].timestamp : null,
  };

  const [selectedGuidanceDisease, setSelectedGuidanceDisease] = useState("Early Blight");

  const handleTabChange = (tabId, diseaseParam) => {
    if (diseaseParam) {
      setSelectedGuidanceDisease(diseaseParam);
    } else if (tabId === "treatment-guidance" && reports.length > 0) {
      // Default to latest scanned prediction if available
      setSelectedGuidanceDisease(reports[0].prediction);
    }
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return <LandingPage onScanClick={() => handleTabChange("disease-detection")} />;

      case "dashboard":
        return (
          <FarmerDashboard
            onScanClick={() => handleTabChange("disease-detection")}
            onAIClick={() => handleTabChange("ai-assistant")}
            onMyFarmClick={() => handleTabChange("my-farm")}
            onGuidanceClick={(dis) => handleTabChange("treatment-guidance", dis)}
            scanStats={scanStats}
            reports={reports}
          />
        );

      case "disease-detection":
        return (
          <DiseaseDetection
            onPredictionComplete={handlePredictionComplete}
            onNavigateTab={handleTabChange}
          />
        );

      case "treatment-guidance":
        return (
          <TreatmentGuidance
            initialDisease={selectedGuidanceDisease}
            onNavigateTab={handleTabChange}
          />
        );

      case "ai-assistant":
        return <AIAssistant latestScan={reports.length > 0 ? reports[0] : null} />;

      case "my-farm":
        return (
          <Container maxWidth="xl" style={{ paddingTop: 32, paddingBottom: 64 }}>
            <SectionHeading
              badge="Acreage Profile • Future Phase"
              title="My Farm Plots & Field Zones"
              subtitle="Manage your potato varieties, harvest cycles, and historical disease scan logs across field acreage."
            />
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <ReusableCard title="Plot 1: Kufri Pukhraj Variety" badge="Rabi Season">
                  <Typography variant="body2" style={{ color: colors.text.secondary, margin: "12px 0" }}>
                    Planted: 15 Oct | Expected Harvest: Early January | Area: 6.2 Acres
                  </Typography>
                  <PrimaryButton
                    size="small"
                    startIcon={<CropFreeIcon />}
                    onClick={() => handleTabChange("disease-detection")}
                  >
                    Diagnose This Plot
                  </PrimaryButton>
                </ReusableCard>
              </Grid>

              <Grid item xs={12} md={6}>
                <ReusableCard title="Plot 2: Kufri Jyoti Variety" badge="Late Harvest">
                  <Typography variant="body2" style={{ color: colors.text.secondary, margin: "12px 0" }}>
                    Planted: 28 Oct | Expected Harvest: February | Area: 4.8 Acres
                  </Typography>
                  <PrimaryButton
                    size="small"
                    startIcon={<CropFreeIcon />}
                    onClick={() => handleTabChange("disease-detection")}
                  >
                    Diagnose This Plot
                  </PrimaryButton>
                </ReusableCard>
              </Grid>
            </Grid>
          </Container>
        );

      default:
        return <LandingPage onScanClick={() => handleTabChange("disease-detection")} />;
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MainLayout activeTab={activeTab} onTabChange={handleTabChange}>
        {renderTabContent()}
      </MainLayout>
    </ThemeProvider>
  );
}

export default App;
