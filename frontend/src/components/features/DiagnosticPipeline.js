import React from "react";
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  makeStyles,
} from "@material-ui/core";
import CloudUploadOutlinedIcon from "@material-ui/icons/CloudUploadOutlined";
import CropFreeIcon from "@material-ui/icons/CropFree";
import LayersOutlinedIcon from "@material-ui/icons/LayersOutlined";
import AssessmentOutlinedIcon from "@material-ui/icons/AssessmentOutlined";
import TrackChangesIcon from "@material-ui/icons/TrackChanges";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorOutlineIcon from "@material-ui/icons/ErrorOutline";
import AssignmentTurnedInOutlinedIcon from "@material-ui/icons/AssignmentTurnedInOutlined";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  pipelineCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "32px 28px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    marginBottom: "36px",
    position: "relative",
    overflow: "hidden",
    backgroundImage: `radial-gradient(circle at 0% 0%, rgba(82, 183, 136, 0.06) 0%, transparent 60%)`,
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    marginBottom: "24px",
    paddingBottom: "16px",
    borderBottom: `1px solid ${colors.border.subtle}`,
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.35rem",
    color: colors.primary.darkest,
  },
  sectionSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.875rem",
    color: colors.text.secondary,
    marginTop: "2px",
  },
  overallBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontSize: "0.8rem",
    fontWeight: 700,
    letterSpacing: "0.03em",
    textTransform: "uppercase",
  },
  badgeIdle: {
    backgroundColor: colors.background.warmCream,
    color: colors.text.secondary,
    border: `1px solid ${colors.border.light}`,
  },
  badgeAnalyzing: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    border: `1px solid ${colors.secondary.light}`,
  },
  badgeCompleted: {
    backgroundColor: colors.secondary.surface,
    color: colors.status.healthy,
    border: `1px solid ${colors.secondary.main}`,
  },
  badgeError: {
    backgroundColor: "#fde8e8",
    color: colors.status.critical,
    border: `1px solid #f8b4b4`,
  },
  stageCard: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "20px 16px",
    border: `1px solid ${colors.border.light}`,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "relative",
    transition: "all 0.25s ease",
  },
  stageActive: {
    backgroundColor: "#ffffff",
    borderColor: colors.secondary.main,
    boxShadow: shadows.hover,
    transform: "translateY(-2px)",
  },
  stageDone: {
    backgroundColor: "#f7fbf8",
    borderColor: colors.secondary.light,
  },
  stageTopRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "12px",
  },
  iconBox: {
    width: "40px",
    height: "40px",
    borderRadius: borderRadius.md,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
    border: `1px solid ${colors.border.light}`,
    color: colors.primary.main,
  },
  iconBoxDone: {
    backgroundColor: colors.secondary.surface,
    color: colors.status.healthy,
    borderColor: colors.secondary.light,
  },
  iconBoxActive: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    borderColor: colors.secondary.main,
  },
  stepNumber: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.75rem",
    fontWeight: 700,
    color: colors.text.muted,
  },
  stageTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "0.95rem",
    color: colors.primary.darkest,
    marginBottom: "4px",
    lineHeight: 1.25,
  },
  stageDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8rem",
    color: colors.text.secondary,
    lineHeight: 1.45,
    marginBottom: "12px",
    flexGrow: 1,
  },
  stageStatusRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderTop: `1px solid ${colors.border.subtle}`,
    paddingTop: "8px",
    marginTop: "auto",
  },
  statusText: {
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.02em",
  },
  latencyText: {
    fontSize: "0.72rem",
    color: colors.text.muted,
    fontWeight: 600,
  },
}));

const PIPELINE_STAGES = [
  {
    step: 1,
    title: "1. Image Uploaded",
    description: "Farmer submits potato leaf image.",
    icon: CloudUploadOutlinedIcon,
  },
  {
    step: 2,
    title: "2. Image Preprocessing",
    description: "Image is prepared and resized to model dimensions (256 × 256 × 3).",
    icon: CropFreeIcon,
  },
  {
    step: 3,
    title: "3. CNN Feature Extraction",
    description: "Trained CNN extracts visual patterns and hierarchical lesion textures.",
    icon: LayersOutlinedIcon,
  },
  {
    step: 4,
    title: "4. Disease Classification",
    description: "Model evaluates image against Early Blight, Late Blight & Healthy classes.",
    icon: AssessmentOutlinedIcon,
  },
  {
    step: 5,
    title: "5. Grad-CAM Explainability",
    description: "Generates heatmap showing image regions that influenced the prediction.",
    icon: TrackChangesIcon,
  },
  {
    step: 6,
    title: "6. Diagnostic Report",
    description: "Compiles final prediction, confidence metrics, and visual explanation.",
    icon: AssignmentTurnedInOutlinedIcon,
  },
];

export const DiagnosticPipeline = ({ status = "idle", metrics = null }) => {
  const classes = useStyles();

  const getOverallBadge = () => {
    switch (status) {
      case "analyzing":
        return (
          <Box className={`${classes.overallBadge} ${classes.badgeAnalyzing}`}>
            <CircularProgress size={14} thickness={5} style={{ color: colors.primary.main }} />
            <span>Backend Inference In Progress</span>
          </Box>
        );
      case "completed":
        return (
          <Box className={`${classes.overallBadge} ${classes.badgeCompleted}`}>
            <CheckCircleIcon style={{ fontSize: 16 }} />
            <span>Diagnostic Pipeline Completed</span>
          </Box>
        );
      case "error":
        return (
          <Box className={`${classes.overallBadge} ${classes.badgeError}`}>
            <ErrorOutlineIcon style={{ fontSize: 16 }} />
            <span>Pipeline Interrupted</span>
          </Box>
        );
      default:
        return (
          <Box className={`${classes.overallBadge} ${classes.badgeIdle}`}>
            <span>Awaiting Leaf Submission</span>
          </Box>
        );
    }
  };

  const getStageState = (step) => {
    if (status === "completed") {
      return "done";
    }
    if (status === "analyzing") {
      if (step === 1) return "done";
      if (step === 2) return "active";
      return "processing";
    }
    if (status === "error") {
      if (step === 1) return "done";
      return "error";
    }
    return "idle";
  };

  const renderStageStatus = (step) => {
    const stageState = getStageState(step);

    if (stageState === "done") {
      let latency = null;
      if (metrics) {
        if (step === 3 && metrics.inference_time_ms) {
          latency = `${metrics.inference_time_ms}ms`;
        } else if (step === 5 && metrics.gradcam_time_ms) {
          latency = `${metrics.gradcam_time_ms}ms`;
        } else if (step === 6 && metrics.total_time_ms) {
          latency = `${metrics.total_time_ms}ms total`;
        }
      }

      return (
        <Box className={classes.stageStatusRow}>
          <Box display="flex" alignItems="center" gap="4px">
            <CheckCircleIcon style={{ fontSize: 15, color: colors.status.healthy }} />
            <Typography className={classes.statusText} style={{ color: colors.status.healthy }}>
              Completed
            </Typography>
          </Box>
          {latency && <Typography className={classes.latencyText}>{latency}</Typography>}
        </Box>
      );
    }

    if (stageState === "active") {
      return (
        <Box className={classes.stageStatusRow}>
          <Box display="flex" alignItems="center" gap="6px">
            <CircularProgress size={12} thickness={5} style={{ color: colors.primary.main }} />
            <Typography className={classes.statusText} style={{ color: colors.primary.main }}>
              Processing...
            </Typography>
          </Box>
        </Box>
      );
    }

    if (stageState === "processing") {
      return (
        <Box className={classes.stageStatusRow}>
          <Typography className={classes.statusText} style={{ color: colors.text.muted }}>
            Queued
          </Typography>
        </Box>
      );
    }

    if (stageState === "error") {
      return (
        <Box className={classes.stageStatusRow}>
          <Typography className={classes.statusText} style={{ color: colors.status.critical }}>
            Failed
          </Typography>
        </Box>
      );
    }

    return (
      <Box className={classes.stageStatusRow}>
        <Typography className={classes.statusText} style={{ color: colors.text.muted }}>
          {step === 1 ? "Ready" : "Pending"}
        </Typography>
      </Box>
    );
  };

  return (
    <Box className={classes.pipelineCard}>
      <Box className={classes.headerRow}>
        <Box>
          <Typography className={classes.sectionTitle}>
            AI Diagnostic Pipeline — See How KisanAI Thinks
          </Typography>
          <Typography className={classes.sectionSubtitle}>
            End-to-end computer vision workflow from leaf tensor ingestion to Grad-CAM explainability
          </Typography>
        </Box>
        {getOverallBadge()}
      </Box>

      <Grid container spacing={2} alignItems="stretch">
        {PIPELINE_STAGES.map((stage) => {
          const IconComp = stage.icon;
          const stageState = getStageState(stage.step);
          const isDone = stageState === "done";
          const isActive = stageState === "active";

          return (
            <Grid item xs={12} sm={6} md={4} lg={2} key={stage.step}>
              <Box
                className={`${classes.stageCard} ${isDone ? classes.stageDone : ""} ${
                  isActive ? classes.stageActive : ""
                }`}
              >
                <Box>
                  <Box className={classes.stageTopRow}>
                    <Box
                      className={`${classes.iconBox} ${isDone ? classes.iconBoxDone : ""} ${
                        isActive ? classes.iconBoxActive : ""
                      }`}
                    >
                      <IconComp style={{ fontSize: 20 }} />
                    </Box>
                    <Typography className={classes.stepNumber}>
                      Stage 0{stage.step}
                    </Typography>
                  </Box>

                  <Typography className={classes.stageTitle}>{stage.title}</Typography>
                  <Typography className={classes.stageDesc}>{stage.description}</Typography>
                </Box>

                {renderStageStatus(stage.step)}
              </Box>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default DiagnosticPipeline;

