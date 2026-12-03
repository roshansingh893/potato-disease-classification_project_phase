import React from "react";
import {
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  makeStyles,
  Grid,
} from "@material-ui/core";
import VolumeUpIcon from "@material-ui/icons/VolumeUp";
import StopIcon from "@material-ui/icons/Stop";
import VerifiedUserOutlinedIcon from "@material-ui/icons/VerifiedUserOutlined";
import EcoIcon from "@material-ui/icons/Eco";
import WarningIcon from "@material-ui/icons/Warning";
import ErrorIcon from "@material-ui/icons/Error";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import LanguageSelector from "../common/LanguageSelector";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import { UI_TRANSLATIONS } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  headerWrapper: {
    marginBottom: "32px",
  },
  topBar: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    marginBottom: "20px",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.darkest,
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.04em",
    border: `1px solid ${colors.secondary.light}`,
  },
  controlsRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  title: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.3rem",
    color: colors.primary.darkest,
    lineHeight: 1.15,
    marginBottom: "8px",
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.75rem",
    },
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    maxWidth: "800px",
    marginBottom: "24px",
  },
  conditionSelectorCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "16px 20px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
  },
  selectorLabelGroup: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  selectorLabel: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "0.95rem",
    color: colors.primary.darkest,
  },
  pillsGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
  },
  conditionPill: {
    borderRadius: borderRadius.pill,
    padding: "8px 18px",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "none",
    border: "1.5px solid transparent",
    cursor: "pointer",
    transition: "all 0.2s ease",
  },
  pillEarlyBlight: {
    backgroundColor: "rgba(224, 122, 95, 0.08)",
    color: colors.status.warning,
    borderColor: "rgba(224, 122, 95, 0.3)",
    "&:hover": {
      backgroundColor: "rgba(224, 122, 95, 0.16)",
    },
  },
  pillEarlyBlightActive: {
    backgroundColor: colors.status.warning,
    color: "#ffffff",
    borderColor: colors.status.warning,
    boxShadow: "0 4px 12px rgba(224, 122, 95, 0.35)",
    "&:hover": {
      backgroundColor: "#d1684c",
    },
  },
  pillLateBlight: {
    backgroundColor: "rgba(189, 43, 43, 0.08)",
    color: colors.status.danger,
    borderColor: "rgba(189, 43, 43, 0.3)",
    "&:hover": {
      backgroundColor: "rgba(189, 43, 43, 0.16)",
    },
  },
  pillLateBlightActive: {
    backgroundColor: colors.status.danger,
    color: "#ffffff",
    borderColor: colors.status.danger,
    boxShadow: "0 4px 12px rgba(189, 43, 43, 0.35)",
    "&:hover": {
      backgroundColor: "#a82020",
    },
  },
  pillHealthy: {
    backgroundColor: "rgba(45, 106, 79, 0.08)",
    color: colors.status.healthy,
    borderColor: "rgba(45, 106, 79, 0.3)",
    "&:hover": {
      backgroundColor: "rgba(45, 106, 79, 0.16)",
    },
  },
  pillHealthyActive: {
    backgroundColor: colors.status.healthy,
    color: "#ffffff",
    borderColor: colors.status.healthy,
    boxShadow: "0 4px 12px rgba(45, 106, 79, 0.35)",
    "&:hover": {
      backgroundColor: colors.primary.dark,
    },
  },
  audioButton: {
    borderRadius: borderRadius.pill,
    padding: "8px 18px",
    fontWeight: 700,
    fontSize: "0.875rem",
    textTransform: "none",
  },
}));

export const TreatmentHeader = ({
  selectedDisease,
  onDiseaseChange,
  currentLang,
  onLanguageChange,
  isAudioPlaying,
  onToggleAudio,
  audioSupported,
}) => {
  const classes = useStyles();
  const ui = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;

  const getPillClass = (conditionKey) => {
    const isSelected = selectedDisease === conditionKey;
    if (conditionKey === "Early Blight") {
      return isSelected ? classes.pillEarlyBlightActive : classes.pillEarlyBlight;
    }
    if (conditionKey === "Late Blight") {
      return isSelected ? classes.pillLateBlightActive : classes.pillLateBlight;
    }
    return isSelected ? classes.pillHealthyActive : classes.pillHealthy;
  };

  const getPillIcon = (conditionKey) => {
    if (conditionKey === "Early Blight") return <WarningIcon style={{ fontSize: 18, marginRight: 6 }} />;
    if (conditionKey === "Late Blight") return <ErrorIcon style={{ fontSize: 18, marginRight: 6 }} />;
    return <EcoIcon style={{ fontSize: 18, marginRight: 6 }} />;
  };

  return (
    <Box className={classes.headerWrapper}>
      {/* Top Meta Bar */}
      <Box className={classes.topBar}>
        <Box className={classes.badge}>
          <VerifiedUserOutlinedIcon style={{ fontSize: 18, color: colors.secondary.dark }} />
          <span>{ui.verifiedSourceLabel}</span>
        </Box>

        <Box className={classes.controlsRow}>
          {/* Audio Narration Trigger */}
          {audioSupported && (
            <Tooltip title={isAudioPlaying ? ui.stopAudio : ui.listenGuide}>
              <span>
                <PrimaryButton
                  className={classes.audioButton}
                  startIcon={isAudioPlaying ? <StopIcon /> : <VolumeUpIcon />}
                  onClick={onToggleAudio}
                  size="small"
                  style={{
                    backgroundColor: isAudioPlaying ? colors.status.danger : colors.primary.darkest,
                  }}
                >
                  {isAudioPlaying ? ui.stopAudio : ui.listenGuide}
                </PrimaryButton>
              </span>
            </Tooltip>
          )}

          {/* Multilingual Selector */}
          <LanguageSelector
            selectedCode={currentLang}
            onLanguageChange={(lang) => onLanguageChange(lang.code)}
          />
        </Box>
      </Box>

      {/* Main Title & Subtitle */}
      <Typography variant="h1" className={classes.title}>
        {ui.pageTitle}
      </Typography>
      <Typography variant="body1" className={classes.subtitle}>
        {ui.pageSubtitle}
      </Typography>

      {/* Interactive Condition Switcher */}
      <Box className={classes.conditionSelectorCard}>
        <Box className={classes.selectorLabelGroup}>
          <Typography className={classes.selectorLabel}>
            {ui.selectedCondition}:
          </Typography>
        </Box>

        <Box className={classes.pillsGroup}>
          <button
            type="button"
            className={`${classes.conditionPill} ${getPillClass("Early Blight")}`}
            onClick={() => onDiseaseChange("Early Blight")}
          >
            <Box display="flex" alignItems="center">
              {getPillIcon("Early Blight")}
              <span>Early Blight (अगेती झुलसा)</span>
            </Box>
          </button>

          <button
            type="button"
            className={`${classes.conditionPill} ${getPillClass("Late Blight")}`}
            onClick={() => onDiseaseChange("Late Blight")}
          >
            <Box display="flex" alignItems="center">
              {getPillIcon("Late Blight")}
              <span>Late Blight (पछेती झुलसा)</span>
            </Box>
          </button>

          <button
            type="button"
            className={`${classes.conditionPill} ${getPillClass("Healthy")}`}
            onClick={() => onDiseaseChange("Healthy")}
          >
            <Box display="flex" alignItems="center">
              {getPillIcon("Healthy")}
              <span>Healthy (निरोग फसल)</span>
            </Box>
          </button>
        </Box>
      </Box>
    </Box>
  );
};

export default TreatmentHeader;

