import React from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Grid,
  Box,
  makeStyles,
} from "@material-ui/core";
import ExpandMoreIcon from "@material-ui/icons/ExpandMore";
import TuneOutlinedIcon from "@material-ui/icons/TuneOutlined";
import TimerOutlinedIcon from "@material-ui/icons/TimerOutlined";
import LayersOutlinedIcon from "@material-ui/icons/LayersOutlined";
import CodeOutlinedIcon from "@material-ui/icons/CodeOutlined";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  accordionRoot: {
    maxWidth: "1140px",
    margin: "0 auto 36px auto",
    backgroundColor: "#ffffff",
    borderRadius: `${borderRadius.xl} !important`,
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    overflow: "hidden",
    "&:before": {
      display: "none",
    },
  },
  summary: {
    padding: "16px 28px",
    backgroundColor: colors.background.default,
    "&:hover": {
      backgroundColor: colors.background.warmCream,
    },
  },
  summaryTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.15rem",
    color: colors.primary.darkest,
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },
  details: {
    padding: "24px 28px 28px 28px",
    backgroundColor: "#ffffff",
    borderTop: `1px solid ${colors.border.subtle}`,
  },
  specCard: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.md,
    padding: "16px 18px",
    border: `1px solid ${colors.border.light}`,
    height: "100%",
  },
  specLabel: {
    fontSize: "0.775rem",
    fontWeight: 700,
    color: colors.text.muted,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginBottom: "4px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  specValue: {
    fontFamily: typography.fontFamily.heading,
    fontSize: "1rem",
    fontWeight: 700,
    color: colors.primary.darkest,
  },
  specNote: {
    fontSize: "0.775rem",
    color: colors.text.secondary,
    marginTop: "2px",
  },
}));

export const TechnicalDetailsAccordion = ({ metrics = null, targetLayer = "conv2d_5" }) => {
  const classes = useStyles();

  const specs = [
    {
      label: "Model Architecture",
      value: (metrics && metrics.model_architecture) || "Sequential CNN (15 Layers)",
      note: "Conv2D, MaxPooling2D, Flatten, Dense with Softmax",
      icon: <LayersOutlinedIcon style={{ fontSize: 16, color: colors.primary.main }} />,
    },
    {
      label: "Framework & Backend",
      value: (metrics && metrics.framework) || "TensorFlow / Keras",
      note: "FastAPI Python backend with tf.GradientTape",
      icon: <CodeOutlinedIcon style={{ fontSize: 16, color: colors.secondary.main }} />,
    },
    {
      label: "Input Dimensions",
      value: (metrics && metrics.input_dimensions) || "256 × 256 × 3",
      note: "Standard RGB tensor normalized to [0, 1]",
      icon: <TuneOutlinedIcon style={{ fontSize: 16, color: colors.accent.amber }} />,
    },
    {
      label: "Explainability Target Layer",
      value: (metrics && metrics.target_layer) || targetLayer,
      note: "Final convolutional feature map pooled for Grad-CAM",
      icon: <TuneOutlinedIcon style={{ fontSize: 16, color: colors.primary.light }} />,
    },
    {
      label: "Inference Latency",
      value: metrics && metrics.inference_time_ms ? `${metrics.inference_time_ms} ms` : "Measured per scan",
      note: "Actual model forward pass execution time",
      icon: <TimerOutlinedIcon style={{ fontSize: 16, color: colors.status.healthy }} />,
    },
    {
      label: "Grad-CAM Computation Time",
      value: metrics && metrics.gradcam_time_ms ? `${metrics.gradcam_time_ms} ms` : "Measured per scan",
      note: "Backprop gradient extraction & colormap blending",
      icon: <TimerOutlinedIcon style={{ fontSize: 16, color: colors.accent.saffron }} />,
    },
  ];

  return (
    <Accordion className={classes.accordionRoot} defaultExpanded={false}>
      <AccordionSummary
        expandIcon={<ExpandMoreIcon style={{ color: colors.primary.main }} />}
        className={classes.summary}
        aria-controls="technical-details-content"
        id="technical-details-header"
      >
        <Typography className={classes.summaryTitle}>
          <TuneOutlinedIcon style={{ color: colors.primary.main }} />
          Behind the AI — Technical Details
        </Typography>
      </AccordionSummary>

      <AccordionDetails className={classes.details}>
        <Grid container spacing={2}>
          {specs.map((spec, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Box className={classes.specCard}>
                <Typography className={classes.specLabel}>
                  {spec.icon}
                  {spec.label}
                </Typography>
                <Typography className={classes.specValue}>{spec.value}</Typography>
                <Typography className={classes.specNote}>{spec.note}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </AccordionDetails>
    </Accordion>
  );
};

export default TechnicalDetailsAccordion;

