import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Checkbox,
  IconButton,
  Tooltip,
  Chip,
  makeStyles,
} from "@material-ui/core";
import VolumeUpIcon from "@material-ui/icons/VolumeUp";
import StopIcon from "@material-ui/icons/Stop";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import RadioButtonUncheckedIcon from "@material-ui/icons/RadioButtonUnchecked";
import PanToolOutlinedIcon from "@material-ui/icons/PanToolOutlined";
import InvertColorsOutlinedIcon from "@material-ui/icons/InvertColorsOutlined";
import BuildOutlinedIcon from "@material-ui/icons/BuildOutlined";
import AutorenewOutlinedIcon from "@material-ui/icons/AutorenewOutlined";
import NotificationImportantOutlinedIcon from "@material-ui/icons/NotificationImportantOutlined";
import LandscapeOutlinedIcon from "@material-ui/icons/LandscapeOutlined";
import SearchOutlinedIcon from "@material-ui/icons/SearchOutlined";
import EcoOutlinedIcon from "@material-ui/icons/EcoOutlined";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import { UI_TRANSLATIONS, DISEASE_GUIDANCE } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  sectionContainer: {
    marginBottom: "40px",
  },
  sectionHeading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.75rem",
    color: colors.primary.darkest,
    marginBottom: "6px",
  },
  sectionSub: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    color: colors.text.secondary,
    marginBottom: "24px",
  },
  stepCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "24px 20px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.subtle,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "relative",
    transition: "all 0.25s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.card,
      borderColor: colors.secondary.light,
    },
  },
  stepCardCompleted: {
    backgroundColor: "rgba(82, 183, 136, 0.04)",
    borderColor: "rgba(82, 183, 136, 0.35)",
  },
  cardTopRow: {
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: "16px",
  },
  badgeAndIcon: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  stepNumberBadge: {
    width: "36px",
    height: "36px",
    borderRadius: borderRadius.pill,
    backgroundColor: colors.primary.darkest,
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "0.95rem",
    flexShrink: 0,
  },
  stepNumberBadgeCompleted: {
    backgroundColor: colors.status.healthy,
  },
  actionIconBox: {
    width: "40px",
    height: "40px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.secondary.light}`,
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.15rem",
    color: colors.primary.darkest,
    lineHeight: 1.3,
    marginBottom: "10px",
  },
  cardTitleCompleted: {
    textDecoration: "line-through",
    color: colors.text.muted,
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "18px",
    flexGrow: 1,
  },
  cardBottomRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: "14px",
    borderTop: `1px solid ${colors.border.subtle}`,
  },
  checkboxWrapper: {
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
    userSelect: "none",
  },
  checkboxLabel: {
    fontSize: "0.85rem",
    fontWeight: 700,
    color: colors.text.primary,
    marginLeft: "4px",
  },
  audioMiniBtn: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.dark,
    padding: "6px 12px",
    borderRadius: borderRadius.pill,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.8rem",
    fontWeight: 700,
    border: `1px solid ${colors.secondary.light}`,
    cursor: "pointer",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: colors.secondary.light,
      color: "#ffffff",
    },
  },
  audioMiniBtnPlaying: {
    backgroundColor: colors.status.danger,
    color: "#ffffff",
    borderColor: colors.status.danger,
    "&:hover": {
      backgroundColor: "#a82020",
    },
  },
}));

export const NextStepsChecklist = ({
  selectedDisease,
  currentLang,
  onSpeak,
  isPlaying,
  currentTrackId,
  audioSupported,
}) => {
  const classes = useStyles();
  const ui = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;
  const diseaseData = DISEASE_GUIDANCE[selectedDisease] || DISEASE_GUIDANCE["Early Blight"];
  const localized = diseaseData.translations[currentLang] || diseaseData.translations.en;

  // Local storage for completed checklist items
  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem("kisanai_completed_steps");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  const toggleStep = (stepId) => {
    setCompletedSteps((prev) => {
      const updated = { ...prev, [stepId]: !prev[stepId] };
      try {
        localStorage.setItem("kisanai_completed_steps", JSON.stringify(updated));
      } catch (e) {
        // ignore localStorage errors
      }
      return updated;
    });
  };

  const getStepIcon = (index) => {
    if (selectedDisease === "Early Blight") {
      switch (index) {
        case 0:
          return <PanToolOutlinedIcon style={{ fontSize: 22 }} />;
        case 1:
          return <InvertColorsOutlinedIcon style={{ fontSize: 22 }} />;
        case 2:
          return <BuildOutlinedIcon style={{ fontSize: 22 }} />;
        default:
          return <AutorenewOutlinedIcon style={{ fontSize: 22 }} />;
      }
    }
    if (selectedDisease === "Late Blight") {
      switch (index) {
        case 0:
          return <PanToolOutlinedIcon style={{ fontSize: 22 }} />;
        case 1:
          return <LandscapeOutlinedIcon style={{ fontSize: 22 }} />;
        case 2:
          return <InvertColorsOutlinedIcon style={{ fontSize: 22 }} />;
        default:
          return <NotificationImportantOutlinedIcon style={{ fontSize: 22 }} />;
      }
    }
    // Healthy
    switch (index) {
      case 0:
        return <SearchOutlinedIcon style={{ fontSize: 22 }} />;
      case 1:
        return <EcoOutlinedIcon style={{ fontSize: 22 }} />;
      case 2:
        return <LandscapeOutlinedIcon style={{ fontSize: 22 }} />;
      default:
        return <CheckCircleIcon style={{ fontSize: 22 }} />;
    }
  };

  return (
    <Box className={classes.sectionContainer}>
      <Typography variant="h3" className={classes.sectionHeading}>
        {ui.nextStepsHeading}
      </Typography>
      <Typography className={classes.sectionSub}>
        {ui.nextStepsSub}
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {localized.nextSteps.map((step, idx) => {
          const isDone = !!completedSteps[step.id];
          const isCurrentTrack = isPlaying && currentTrackId === step.id;

          return (
            <Grid item xs={12} sm={6} md={3} key={step.id}>
              <Box
                className={`${classes.stepCard} ${isDone ? classes.stepCardCompleted : ""}`}
              >
                {/* Top Row: Step Number & Descriptive Icon */}
                <Box className={classes.cardTopRow}>
                  <Box className={classes.badgeAndIcon}>
                    <Box
                      className={`${classes.stepNumberBadge} ${
                        isDone ? classes.stepNumberBadgeCompleted : ""
                      }`}
                    >
                      {isDone ? "✓" : idx + 1}
                    </Box>
                    <Box className={classes.actionIconBox}>{getStepIcon(idx)}</Box>
                  </Box>
                  {isDone && (
                    <Chip
                      size="small"
                      label={ui.markCompleted}
                      style={{
                        backgroundColor: "rgba(45, 106, 79, 0.12)",
                        color: colors.status.healthy,
                        fontWeight: 700,
                        fontSize: "0.75rem",
                      }}
                    />
                  )}
                </Box>

                {/* Content: Title & Actionable Description */}
                <Typography
                  className={`${classes.cardTitle} ${isDone ? classes.cardTitleCompleted : ""}`}
                >
                  {step.title}
                </Typography>
                <Typography className={classes.cardDesc}>
                  {step.desc}
                </Typography>

                {/* Bottom Row: Completion Checkbox & Audio Trigger */}
                <Box className={classes.cardBottomRow}>
                  <Box
                    className={classes.checkboxWrapper}
                    onClick={() => toggleStep(step.id)}
                  >
                    <Checkbox
                      checked={isDone}
                      onChange={() => toggleStep(step.id)}
                      color="primary"
                      icon={<RadioButtonUncheckedIcon style={{ fontSize: 20, color: colors.text.muted }} />}
                      checkedIcon={<CheckCircleIcon style={{ fontSize: 20, color: colors.status.healthy }} />}
                      style={{ padding: 0 }}
                    />
                    <Typography className={classes.checkboxLabel}>
                      {isDone ? ui.markCompleted : ui.pending}
                    </Typography>
                  </Box>

                  {audioSupported && (
                    <button
                      type="button"
                      className={`${classes.audioMiniBtn} ${
                        isCurrentTrack ? classes.audioMiniBtnPlaying : ""
                      }`}
                      onClick={() => onSpeak(step.audio, currentLang, step.id)}
                    >
                      {isCurrentTrack ? (
                        <>
                          <StopIcon style={{ fontSize: 16 }} />
                          <span>{ui.stopAudio}</span>
                        </>
                      ) : (
                        <>
                          <VolumeUpIcon style={{ fontSize: 16 }} />
                          <span>{ui.listenStep}</span>
                        </>
                      )}
                    </button>
                  )}
                </Box>
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default NextStepsChecklist;

