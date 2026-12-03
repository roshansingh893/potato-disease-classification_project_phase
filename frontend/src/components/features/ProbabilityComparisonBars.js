import React from "react";
import { Box, Typography, makeStyles } from "@material-ui/core";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import WarningOutlinedIcon from "@material-ui/icons/WarningOutlined";
import ErrorOutlineIcon from "@material-ui/icons/ErrorOutline";

import { colors, borderRadius, typography } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  container: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "20px 22px",
    border: `1px solid ${colors.border.light}`,
    marginTop: "20px",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
  },
  chartTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "0.95rem",
    color: colors.primary.darkest,
  },
  noteText: {
    fontSize: "0.75rem",
    color: colors.text.muted,
  },
  barItem: {
    marginBottom: "14px",
    "&:last-child": {
      marginBottom: 0,
    },
  },
  labelRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  className: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.85rem",
    fontWeight: 600,
    color: colors.text.primary,
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  probabilityValue: {
    fontFamily: typography.fontFamily.heading,
    fontSize: "0.9rem",
    fontWeight: 700,
  },
  barTrack: {
    width: "100%",
    height: "10px",
    backgroundColor: "#e8ece9",
    borderRadius: borderRadius.pill,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: borderRadius.pill,
    transition: "width 0.8s cubic-bezier(0.4, 0, 0.2, 1)",
  },
}));

export const ProbabilityComparisonBars = ({ probabilities = {}, predictedClass = "" }) => {
  const classes = useStyles();

  const classConfigs = [
    {
      name: "Early Blight",
      key: "Early Blight",
      color: colors.accent.saffron,
      icon: <WarningOutlinedIcon style={{ fontSize: 16, color: colors.accent.saffron }} />,
    },
    {
      name: "Late Blight",
      key: "Late Blight",
      color: colors.status.critical,
      icon: <ErrorOutlineIcon style={{ fontSize: 16, color: colors.status.critical }} />,
    },
    {
      name: "Healthy",
      key: "Healthy",
      color: colors.status.healthy,
      icon: <CheckCircleOutlineIcon style={{ fontSize: 16, color: colors.status.healthy }} />,
    },
  ];

  return (
    <Box className={classes.container}>
      <Box className={classes.titleRow}>
        <Typography className={classes.chartTitle}>
          Class Probability Breakdown
        </Typography>
        <Typography className={classes.noteText}>
          Softmax Neural Confidence Distribution
        </Typography>
      </Box>

      {classConfigs.map((cfg) => {
        const rawProb = probabilities[cfg.key];
        const probValue = typeof rawProb === "number" ? rawProb : 0;
        const percent = Math.min(100, Math.max(0, probValue * 100));
        const isPredicted = predictedClass === cfg.key;

        return (
          <Box key={cfg.key} className={classes.barItem}>
            <Box className={classes.labelRow}>
              <Box className={classes.className}>
                {cfg.icon}
                <span style={{ fontWeight: isPredicted ? 700 : 500 }}>
                  {cfg.name} {isPredicted ? "(Predicted)" : ""}
                </span>
              </Box>
              <Typography
                className={classes.probabilityValue}
                style={{ color: isPredicted ? cfg.color : colors.text.secondary }}
              >
                {percent >= 0.05 ? `${percent.toFixed(1)}%` : "<0.1%"}
              </Typography>
            </Box>

            <Box className={classes.barTrack}>
              <Box
                className={classes.barFill}
                style={{
                  width: `${percent}%`,
                  backgroundColor: cfg.color,
                  opacity: isPredicted ? 1 : 0.65,
                }}
              />
            </Box>
          </Box>
        );
      })}
    </Box>
  );
};

export default ProbabilityComparisonBars;

