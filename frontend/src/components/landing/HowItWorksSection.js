import React from "react";
import { Container, Grid, Typography, Box, makeStyles } from "@material-ui/core";
import AddAPhotoOutlinedIcon from "@material-ui/icons/AddAPhotoOutlined";
import MemoryOutlinedIcon from "@material-ui/icons/MemoryOutlined";
import VisibilityOutlinedIcon from "@material-ui/icons/VisibilityOutlined";
import AssignmentTurnedInOutlinedIcon from "@material-ui/icons/AssignmentTurnedInOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import SectionHeading from "../common/SectionHeading";

const useStyles = makeStyles((theme) => ({
  sectionRoot: {
    paddingTop: "48px",
    paddingBottom: "64px",
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.xl,
    margin: "32px 0",
    position: "relative",
    border: `1px solid ${colors.border.subtle}`,
  },
  stepsContainer: {
    position: "relative",
    marginTop: "24px",
  },
  stepCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.lg,
    padding: "32px 24px",
    height: "100%",
    border: `1px solid ${colors.border.light}`,
    boxShadow: shadows.card,
    position: "relative",
    transition: "all 0.3s ease",
    display: "flex",
    flexDirection: "column",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
      "& $stepNumber": {
        backgroundColor: colors.primary.main,
        color: "#ffffff",
      },
    },
  },
  stepNumber: {
    position: "absolute",
    top: "-16px",
    left: "24px",
    width: "36px",
    height: "36px",
    borderRadius: borderRadius.circle,
    backgroundColor: colors.primary.darkest,
    color: "#ffffff",
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "0.95rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: shadows.subtle,
    transition: "all 0.3s ease",
  },
  iconBox: {
    width: "56px",
    height: "56px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "12px 0 20px 0",
    border: `1px solid ${colors.secondary.light}`,
  },
  stepTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.2rem",
    color: colors.primary.darkest,
    marginBottom: "10px",
  },
  stepDescription: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
  },
}));

const STEPS = [
  {
    step: "01",
    title: "Capture Leaf Photo",
    icon: AddAPhotoOutlinedIcon,
    description:
      "Take a clear photograph of a symptomatic potato plant leaf using your smartphone or upload an existing image from your gallery.",
  },
  {
    step: "02",
    title: "Deep CNN Analysis",
    icon: MemoryOutlinedIcon,
    description:
      "Our 15-layer convolutional model analyzes cellular texture, chlorosis patterns, and lesion margins in under 500 milliseconds.",
  },
  {
    step: "03",
    title: "Grad-CAM Explanation",
    icon: VisibilityOutlinedIcon,
    description:
      "The system generates a colored activation heatmap showing the exact leaf sections that triggered the AI's diagnosis.",
  },
  {
    step: "04",
    title: "Actionable Guidance",
    icon: AssignmentTurnedInOutlinedIcon,
    description:
      "Review the diagnosis, understand the severity, and receive regional guidance aligned with agricultural best practices.",
  },
];

export const HowItWorksSection = () => {
  const classes = useStyles();

  return (
    <section className={classes.sectionRoot}>
      <Container maxWidth="xl">
        <SectionHeading
          badge="Simple 4-Step Process"
          title="How KisanAI Works in the Field"
          subtitle="Designed for quick, reliable decision-making directly from your farm without complicated laboratory delays."
          align="center"
        />

        <Grid container spacing={3} className={classes.stepsContainer} alignItems="stretch">
          {STEPS.map((item) => {
            const IconComponent = item.icon;
            return (
              <Grid item xs={12} sm={6} md={3} key={item.step}>
                <Box className={classes.stepCard}>
                  <Box className={classes.stepNumber}>{item.step}</Box>
                  <Box className={classes.iconBox}>
                    <IconComponent style={{ fontSize: 28 }} />
                  </Box>
                  <Typography className={classes.stepTitle}>{item.title}</Typography>
                  <Typography className={classes.stepDescription}>{item.description}</Typography>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </section>
  );
};

export default HowItWorksSection;
