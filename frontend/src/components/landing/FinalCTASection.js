import React from "react";
import { Container, Typography, Box, makeStyles } from "@material-ui/core";
import CropFreeIcon from "@material-ui/icons/CropFree";
import SpaIcon from "@material-ui/icons/Spa";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";

const useStyles = makeStyles((theme) => ({
  ctaSection: {
    paddingTop: "40px",
    paddingBottom: "80px",
  },
  cardBanner: {
    background: `linear-gradient(135deg, ${colors.primary.darkest} 0%, ${colors.primary.dark} 60%, ${colors.primary.main} 100%)`,
    borderRadius: borderRadius.xl,
    padding: "64px 48px",
    textAlign: "center",
    color: "#ffffff",
    boxShadow: shadows.elevated,
    position: "relative",
    overflow: "hidden",
    border: `1px solid rgba(82, 183, 136, 0.3)`,
    [theme.breakpoints.down("xs")]: {
      padding: "48px 24px",
    },
    "&::before": {
      content: '""',
      position: "absolute",
      top: "-50%",
      left: "-20%",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(82, 183, 136, 0.15) 0%, transparent 70%)",
      pointerEvents: "none",
    },
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: "-40%",
      right: "-10%",
      width: "350px",
      height: "350px",
      borderRadius: "50%",
      background: "radial-gradient(circle, rgba(233, 196, 106, 0.12) 0%, transparent 70%)",
      pointerEvents: "none",
    },
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: "rgba(82, 183, 136, 0.2)",
    color: colors.secondary.light,
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8125rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "6px 16px",
    borderRadius: borderRadius.pill,
    border: "1px solid rgba(82, 183, 136, 0.3)",
    marginBottom: "20px",
  },
  heading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.75rem",
    color: "#ffffff",
    letterSpacing: "-0.02em",
    lineHeight: 1.2,
    marginBottom: "16px",
    [theme.breakpoints.down("xs")]: {
      fontSize: "2rem",
    },
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.1rem",
    color: "rgba(255, 255, 255, 0.82)",
    maxWidth: "640px",
    margin: "0 auto 36px auto",
    lineHeight: 1.6,
  },
  scanButton: {
    backgroundColor: colors.secondary.main,
    color: colors.primary.darkest,
    fontWeight: 700,
    fontSize: "1.05rem",
    padding: "14px 36px",
    borderRadius: borderRadius.pill,
    boxShadow: "0 6px 20px rgba(82, 183, 136, 0.4)",
    "&:hover": {
      backgroundColor: colors.secondary.light,
      transform: "translateY(-2px)",
      boxShadow: "0 10px 28px rgba(82, 183, 136, 0.5)",
    },
  },
}));

export const FinalCTASection = ({ onScanClick }) => {
  const classes = useStyles();

  return (
    <section className={classes.ctaSection}>
      <Container maxWidth="xl">
        <Box className={classes.cardBanner}>
          <Box className={classes.badge}>
            <SpaIcon style={{ fontSize: 16 }} />
            Free & Open for Every Indian Farmer
          </Box>

          <Typography variant="h2" className={classes.heading}>
            Let's Make Every Harvest Healthier.
          </Typography>

          <Typography className={classes.subtitle}>
            Start by uploading a potato leaf image and let KisanAI help you understand your crop.
          </Typography>

          <PrimaryButton
            size="large"
            startIcon={<CropFreeIcon style={{ fontSize: 22 }} />}
            onClick={onScanClick}
            className={classes.scanButton}
          >
            Scan Your Crop Now
          </PrimaryButton>
        </Box>
      </Container>
    </section>
  );
};

export default FinalCTASection;
