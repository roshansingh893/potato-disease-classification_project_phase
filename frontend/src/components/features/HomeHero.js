import React from "react";
import { Container, Grid, Typography, Box, makeStyles } from "@material-ui/core";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import SecurityIcon from "@material-ui/icons/Security";
import TimelineIcon from "@material-ui/icons/Timeline";
import CropFreeIcon from "@material-ui/icons/CropFree";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import ReusableCard from "../common/ReusableCard";
import heroImage from "../../assets/images/smart_farming_hero.jpg";

const useStyles = makeStyles((theme) => ({
  heroSection: {
    paddingTop: "48px",
    paddingBottom: "48px",
    [theme.breakpoints.down("xs")]: {
      paddingTop: "24px",
      paddingBottom: "24px",
    },
  },
  heroBanner: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    overflow: "hidden",
    position: "relative",
    marginBottom: "40px",
  },
  heroContent: {
    padding: "48px 40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    height: "100%",
    [theme.breakpoints.down("sm")]: {
      padding: "32px 24px",
    },
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    fontSize: "0.8125rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
    marginBottom: "16px",
    width: "fit-content",
  },
  heroTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.6rem",
    color: colors.primary.darkest,
    lineHeight: 1.15,
    marginBottom: "16px",
    letterSpacing: "-0.02em",
    [theme.breakpoints.down("md")]: {
      fontSize: "2.2rem",
    },
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.75rem",
    },
    "& span": {
      color: colors.primary.main,
      position: "relative",
    },
  },
  heroSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "28px",
  },
  buttonGroup: {
    display: "flex",
    gap: "14px",
    flexWrap: "wrap",
    marginBottom: "24px",
  },
  imageWrapper: {
    height: "100%",
    minHeight: "360px",
    position: "relative",
    overflow: "hidden",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },
  },
  featureCard: {
    height: "100%",
    backgroundColor: "#ffffff",
    border: `1px solid ${colors.border.subtle}`,
    borderRadius: borderRadius.lg,
    padding: "24px",
    transition: "all 0.25s ease-in-out",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.hover,
    },
  },
  iconBox: {
    width: "48px",
    height: "48px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
    border: `1px solid ${colors.secondary.light}`,
  },
  featureTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.15rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  featureDesc: {
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.5,
  },
}));

export const HomeHero = ({ onScanClick }) => {
  const classes = useStyles();

  return (
    <Box className={classes.heroSection}>
      <Container maxWidth="xl">
        {/* Main Hero Card */}
        <Box className={classes.heroBanner}>
          <Grid container alignItems="stretch">
            <Grid item xs={12} md={7}>
              <Box className={classes.heroContent}>
                <Box className={classes.badge}>
                  🌱 Smart Agriculture for Indian Farmers
                </Box>
                <Typography variant="h1" className={classes.heroTitle}>
                  Intelligent Crop Protection & <span>Explainable AI</span> Advisory
                </Typography>
                <Typography className={classes.heroSubtitle}>
                  Protect your potato yield from devastating Early and Late Blight. Upload a leaf photo to receive instant neural network diagnostics with transparent Grad-CAM activation heatmaps.
                </Typography>

                <Box className={classes.buttonGroup}>
                  <PrimaryButton
                    size="large"
                    startIcon={<CropFreeIcon />}
                    onClick={onScanClick}
                  >
                    Scan Your Crop
                  </PrimaryButton>
                  <SecondaryButton size="large" onClick={onScanClick}>
                    View Diagnostics Demo
                  </SecondaryButton>
                </Box>

                <Box display="flex" alignItems="center" gap="20px" flexWrap="wrap" pt={1}>
                  <Box display="flex" alignItems="center" gap="6px">
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <Typography variant="caption" style={{ fontWeight: 600, color: colors.text.secondary }}>
                      99%+ Accuracy on Field Data
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap="6px">
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <Typography variant="caption" style={{ fontWeight: 600, color: colors.text.secondary }}>
                      Grad-CAM Visual Explanations
                    </Typography>
                  </Box>
                  <Box display="flex" alignItems="center" gap="6px">
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <Typography variant="caption" style={{ fontWeight: 600, color: colors.text.secondary }}>
                      Toll-Free Kisan Support
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            <Grid item xs={12} md={5}>
              <Box className={classes.imageWrapper}>
                <img
                  src={heroImage}
                  alt="Indian farmer inspecting potato field using smart technology"
                />
              </Box>
            </Grid>
          </Grid>
        </Box>

        {/* 3 Pillar Cards */}
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <ReusableCard hoverable className={classes.featureCard}>
              <Box className={classes.iconBox}>
                <CropFreeIcon />
              </Box>
              <Typography className={classes.featureTitle}>Deep CNN Classification</Typography>
              <Typography className={classes.featureDesc}>
                Specialized 15-layer deep convolutional model trained to detect Early Blight, Late Blight, and Healthy potato leaves with lab-grade precision.
              </Typography>
            </ReusableCard>
          </Grid>

          <Grid item xs={12} md={4}>
            <ReusableCard hoverable className={classes.featureCard}>
              <Box className={classes.iconBox}>
                <SecurityIcon />
              </Box>
              <Typography className={classes.featureTitle}>Transparent Explainable AI</Typography>
              <Typography className={classes.featureDesc}>
                Grad-CAM overlays project real-time gradient heatmaps onto diseased leaf regions so farmers see exactly why an AI decision was reached.
              </Typography>
            </ReusableCard>
          </Grid>

          <Grid item xs={12} md={4}>
            <ReusableCard hoverable className={classes.featureCard}>
              <Box className={classes.iconBox}>
                <TimelineIcon />
              </Box>
              <Typography className={classes.featureTitle}>Actionable Yield Protection</Typography>
              <Typography className={classes.featureDesc}>
                Early detection prevents catastrophic fungal spread in rainy seasons, cutting pesticide costs and maximizing market harvest returns.
              </Typography>
            </ReusableCard>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default HomeHero;
