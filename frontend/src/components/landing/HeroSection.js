import React from "react";
import { Container, Grid, Typography, Box, makeStyles } from "@material-ui/core";
import CropFreeIcon from "@material-ui/icons/CropFree";
import RecordVoiceOverIcon from "@material-ui/icons/RecordVoiceOver";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import heroImage from "../../assets/images/smart_farming_hero.jpg";

const useStyles = makeStyles((theme) => ({
  heroRoot: {
    paddingTop: "56px",
    paddingBottom: "56px",
    position: "relative",
    overflow: "hidden",
    [theme.breakpoints.down("sm")]: {
      paddingTop: "32px",
      paddingBottom: "40px",
    },
  },
  heroBanner: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    overflow: "hidden",
    position: "relative",
  },
  contentWrapper: {
    padding: "56px 48px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    height: "100%",
    [theme.breakpoints.down("md")]: {
      padding: "40px 32px",
    },
    [theme.breakpoints.down("xs")]: {
      padding: "32px 20px",
    },
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    fontSize: "0.8125rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
    marginBottom: "20px",
    width: "fit-content",
  },
  mainHeading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "3rem",
    color: colors.primary.darkest,
    lineHeight: 1.15,
    letterSpacing: "-0.025em",
    marginBottom: "18px",
    [theme.breakpoints.down("md")]: {
      fontSize: "2.4rem",
    },
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.9rem",
    },
    "& span": {
      color: colors.primary.main,
      position: "relative",
      display: "inline-block",
    },
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.125rem",
    color: colors.text.secondary,
    lineHeight: 1.65,
    marginBottom: "32px",
    maxWidth: "560px",
    [theme.breakpoints.down("xs")]: {
      fontSize: "1rem",
      marginBottom: "24px",
    },
  },
  ctaRow: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "32px",
  },
  imageContainer: {
    position: "relative",
    height: "100%",
    minHeight: "440px",
    display: "flex",
    alignItems: "center",
    overflow: "hidden",
    [theme.breakpoints.down("sm")]: {
      minHeight: "320px",
    },
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      display: "block",
    },
  },
  imageOverlayBadge: {
    position: "absolute",
    bottom: "24px",
    left: "24px",
    backgroundColor: "rgba(8, 28, 21, 0.85)",
    backdropFilter: "blur(10px)",
    color: "#ffffff",
    padding: "12px 18px",
    borderRadius: borderRadius.md,
    border: `1px solid rgba(82, 183, 136, 0.4)`,
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: shadows.elevated,
    [theme.breakpoints.down("xs")]: {
      bottom: "16px",
      left: "16px",
      right: "16px",
    },
  },
  trustPills: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    borderTop: `1px solid ${colors.border.subtle}`,
    paddingTop: "20px",
  },
  pillItem: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.85rem",
    fontWeight: 600,
    color: colors.text.secondary,
  },
}));

export const HeroSection = ({ onScanClick, onExploreAIClick }) => {
  const classes = useStyles();

  return (
    <section className={classes.heroRoot}>
      <Container maxWidth="xl">
        <Box className={classes.heroBanner}>
          <Grid container alignItems="stretch">
            {/* Left Column: Typography & CTAs */}
            <Grid item xs={12} md={7}>
              <Box className={classes.contentWrapper}>
                <Box className={classes.badge}>
                  <VerifiedUserIcon style={{ fontSize: 16 }} />
                  AI Precision Agriculture for Indian Farmers
                </Box>

                <Typography variant="h1" className={classes.mainHeading}>
                  Healthy Crops. <span>Smarter Farming.</span> Better Harvests.
                </Typography>

                <Typography className={classes.subtitle}>
                  Your intelligent farming companion. Detect crop diseases, understand your plants and get actionable guidance in your own language.
                </Typography>

                <Box className={classes.ctaRow}>
                  <PrimaryButton
                    size="large"
                    startIcon={<CropFreeIcon />}
                    onClick={onScanClick}
                  >
                    Scan Your Crop
                  </PrimaryButton>
                  <SecondaryButton
                    size="large"
                    startIcon={<RecordVoiceOverIcon />}
                    onClick={onExploreAIClick}
                  >
                    Explore AI Assistant
                  </SecondaryButton>
                </Box>

                <Box className={classes.trustPills}>
                  <Box className={classes.pillItem}>
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <span>Grad-CAM Explainable AI</span>
                  </Box>
                  <Box className={classes.pillItem}>
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <span>Instant Potato Leaf Diagnostics</span>
                  </Box>
                  <Box className={classes.pillItem}>
                    <CheckCircleOutlineIcon style={{ color: colors.secondary.main, fontSize: 18 }} />
                    <span>Multilingual Voice & Text</span>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Right Column: High Quality Agriculture Photography */}
            <Grid item xs={12} md={5}>
              <Box className={classes.imageContainer}>
                <img
                  src={heroImage}
                  alt="Indian farmer utilizing AI smart agriculture technology in potato fields"
                />
                <Box className={classes.imageOverlayBadge}>
                  <Box
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: colors.secondary.main,
                      boxShadow: "0 0 10px #52b788",
                    }}
                  />
                  <Box>
                    <Typography style={{ fontSize: "0.85rem", fontWeight: 700, color: "#ffffff" }}>
                      Live Field Monitoring Ready
                    </Typography>
                    <Typography style={{ fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.75)" }}>
                      Trained on thousands of Indian potato leaf samples
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </section>
  );
};

export default HeroSection;
