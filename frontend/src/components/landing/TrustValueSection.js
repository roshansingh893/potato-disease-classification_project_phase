import React from "react";
import { Container, Grid, Typography, Box, makeStyles } from "@material-ui/core";
import CameraAltOutlinedIcon from "@material-ui/icons/CameraAltOutlined";
import BubbleChartOutlinedIcon from "@material-ui/icons/BubbleChartOutlined";
import TranslateOutlinedIcon from "@material-ui/icons/TranslateOutlined";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import SectionHeading from "../common/SectionHeading";
import ReusableCard from "../common/ReusableCard";

const useStyles = makeStyles((theme) => ({
  sectionRoot: {
    paddingTop: "40px",
    paddingBottom: "64px",
  },
  valueCard: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    backgroundColor: "#ffffff",
    border: `1.5px solid ${colors.border.subtle}`,
    borderRadius: borderRadius.xl,
    padding: "36px 30px",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
    "&:hover": {
      transform: "translateY(-6px)",
      borderColor: colors.secondary.light,
      boxShadow: shadows.hover,
      "& $iconWrapper": {
        backgroundColor: colors.primary.main,
        color: "#ffffff",
        transform: "scale(1.08)",
      },
    },
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "4px",
      background: `linear-gradient(90deg, ${colors.primary.main}, ${colors.secondary.main})`,
      opacity: 0,
      transition: "opacity 0.3s ease",
    },
    "&:hover::before": {
      opacity: 1,
    },
  },
  iconWrapper: {
    width: "60px",
    height: "60px",
    borderRadius: borderRadius.lg,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "24px",
    border: `1px solid ${colors.secondary.light}`,
    transition: "all 0.3s ease",
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.35rem",
    color: colors.primary.darkest,
    marginBottom: "12px",
    lineHeight: 1.3,
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "24px",
    flexGrow: 1,
  },
  cardFeatureList: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 20px 0",
    borderTop: `1px solid ${colors.border.subtle}`,
    paddingTop: "16px",
  },
  featureItem: {
    fontSize: "0.85rem",
    color: colors.text.primary,
    fontWeight: 600,
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginBottom: "8px",
    "&::before": {
      content: '"✓"',
      color: colors.secondary.main,
      fontWeight: 800,
    },
  },
  cardLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    color: colors.primary.main,
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    fontWeight: 700,
    cursor: "pointer",
    transition: "gap 0.2s ease",
    "&:hover": {
      gap: "10px",
      color: colors.primary.darkest,
    },
  },
}));

const VALUES = [
  {
    id: "detection",
    title: "AI Disease Detection",
    icon: CameraAltOutlinedIcon,
    badge: "Computer Vision",
    description:
      "Identify potato leaf diseases with laboratory-grade precision in under 1 second. Our 15-layer convolutional neural network recognizes Early Blight, Late Blight, and Healthy foliage.",
    features: [
      "99%+ accuracy on real field leaf images",
      "Robust to varying angles and lighting",
      "Instant offline-capable inference architecture",
    ],
    actionText: "Try leaf scanner",
  },
  {
    id: "explainable",
    title: "Explainable AI (Grad-CAM)",
    icon: BubbleChartOutlinedIcon,
    badge: "Transparent AI",
    description:
      "Never accept black-box machine learning blind faith. Gradient-weighted Class Activation Mapping projects visual heatmaps highlighting the exact tissue lesions influencing the prediction.",
    features: [
      "Color-coded neural activation overlay",
      "Verifiable diagnostic visual proof",
      "Builds trust for farmers & agronomists",
    ],
    actionText: "See how Grad-CAM works",
  },
  {
    id: "multilingual",
    title: "Multilingual Farming Guidance",
    icon: TranslateOutlinedIcon,
    badge: "Regional Access",
    description:
      "Receive understandable, actionable agricultural guidance tailored to local Indian climates and dialects. Designed for effortless comprehension across Hindi, Punjabi, Bengali, and English.",
    features: [
      "Clear regional language explanations",
      "Voice and audio readouts for accessibility",
      "ICAR & State agriculture compliant",
    ],
    actionText: "Explore languages",
  },
];

export const TrustValueSection = ({ onScanClick, onLearnMoreClick }) => {
  const classes = useStyles();

  return (
    <section className={classes.sectionRoot}>
      <Container maxWidth="xl">
        <SectionHeading
          badge="Why Indian Farmers Trust KisanAI"
          title="Engineered for Precision, Grounded in Field Reality"
          subtitle="Combining advanced deep learning with farmer-first simplicity to safeguard potato harvests across Indian states."
          align="center"
        />

        <Grid container spacing={4} alignItems="stretch">
          {VALUES.map((item) => {
            const IconComponent = item.icon;
            return (
              <Grid item xs={12} md={4} key={item.id}>
                <ReusableCard padding="none" className={classes.valueCard}>
                  <Box>
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Box className={classes.iconWrapper}>
                        <IconComponent style={{ fontSize: 30 }} />
                      </Box>
                      <Box
                        style={{
                          backgroundColor: colors.secondary.surface,
                          color: colors.primary.dark,
                          padding: "4px 10px",
                          borderRadius: borderRadius.pill,
                          fontSize: "0.75rem",
                          fontWeight: 700,
                          border: `1px solid ${colors.secondary.light}`,
                        }}
                      >
                        {item.badge}
                      </Box>
                    </Box>

                    <Typography className={classes.cardTitle}>{item.title}</Typography>
                    <Typography className={classes.cardDesc}>{item.description}</Typography>

                    <ul className={classes.cardFeatureList}>
                      {item.features.map((feat, idx) => (
                        <li key={idx} className={classes.featureItem}>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </Box>

                  <Box
                    className={classes.cardLink}
                    onClick={() => {
                      if (item.id === "detection") onScanClick();
                      else if (onLearnMoreClick) onLearnMoreClick(item.id);
                    }}
                  >
                    <span>{item.actionText}</span>
                    <ArrowForwardIcon style={{ fontSize: 16 }} />
                  </Box>
                </ReusableCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
};

export default TrustValueSection;
