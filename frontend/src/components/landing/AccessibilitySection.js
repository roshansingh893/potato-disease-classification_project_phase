import React from "react";
import { Container, Grid, Typography, Box, makeStyles } from "@material-ui/core";
import HearingOutlinedIcon from "@material-ui/icons/HearingOutlined";
import TouchAppOutlinedIcon from "@material-ui/icons/TouchAppOutlined";
import ViewQuiltOutlinedIcon from "@material-ui/icons/ViewQuiltOutlined";
import PublicOutlinedIcon from "@material-ui/icons/PublicOutlined";
import HeadsetMicOutlinedIcon from "@material-ui/icons/HeadsetMicOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import SectionHeading from "../common/SectionHeading";
import ReusableCard from "../common/ReusableCard";

const useStyles = makeStyles((theme) => ({
  sectionRoot: {
    paddingTop: "56px",
    paddingBottom: "64px",
    backgroundColor: colors.background.default,
  },
  card: {
    height: "100%",
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.lg,
    border: `1px solid ${colors.border.subtle}`,
    padding: "28px 24px",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.25s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
    },
  },
  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
    border: `1px solid ${colors.secondary.light}`,
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.15rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8875rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
  },
  bannerHighlight: {
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.xl,
    padding: "36px 32px",
    marginTop: "40px",
    border: `1.5px dashed ${colors.secondary.light}`,
    display: "flex",
    alignItems: "center",
    gap: "24px",
    [theme.breakpoints.down("sm")]: {
      flexDirection: "column",
      textAlign: "center",
      padding: "28px 20px",
    },
  },
  bannerIcon: {
    width: "64px",
    height: "64px",
    borderRadius: borderRadius.circle,
    backgroundColor: colors.primary.main,
    color: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    boxShadow: shadows.subtle,
  },
}));

const ACCESSIBILITY_PILLARS = [
  {
    icon: HearingOutlinedIcon,
    title: "Voice-Based Interaction",
    desc: "Speak directly in local dialects. Farmers don't need to type scientific pathogen names or search confusing botanical terms.",
  },
  {
    icon: HeadsetMicOutlinedIcon,
    title: "Clear Audio Instructions",
    desc: "Diagnostic results and seasonal fungicide steps can be played aloud in crystal clear audio, ensuring clarity for non-readers.",
  },
  {
    icon: ViewQuiltOutlinedIcon,
    title: "Visual Step-by-Step Guidance",
    desc: "Large photo cards and clear Grad-CAM heatmaps tell the story visually. High-contrast colors work even in bright sunlight on the farm.",
  },
  {
    icon: TouchAppOutlinedIcon,
    title: "Effortless Single-Tap Interface",
    desc: "A streamlined dropzone designed with large tap targets. Simply take a leaf picture and tap once to get your diagnosis.",
  },
  {
    icon: PublicOutlinedIcon,
    title: "Dialect & Regional Language",
    desc: "Tailored phrasing that respects regional colloquial agricultural vocabulary used by farmers in Uttar Pradesh, Punjab, Bengal, and Bihar.",
  },
];

export const AccessibilitySection = () => {
  const classes = useStyles();

  return (
    <section className={classes.sectionRoot}>
      <Container maxWidth="xl">
        <SectionHeading
          badge="Inclusive AgriTech"
          title="Designed for Every Kisan, Regardless of Literacy"
          subtitle="True agricultural technology leaves no farmer behind. KisanAI is intentionally designed so growers who cannot comfortably read or write can protect their crops with total confidence."
          align="center"
        />

        <Grid container spacing={3} alignItems="stretch">
          {ACCESSIBILITY_PILLARS.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <Grid item xs={12} sm={6} md={idx === 4 ? 12 : 3} key={idx}>
                <ReusableCard padding="none" className={classes.card}>
                  <Box className={classes.iconBox}>
                    <IconComponent style={{ fontSize: 26 }} />
                  </Box>
                  <Typography className={classes.cardTitle}>{pillar.title}</Typography>
                  <Typography className={classes.cardDesc}>{pillar.desc}</Typography>
                </ReusableCard>
              </Grid>
            );
          })}
        </Grid>

        <Box className={classes.bannerHighlight}>
          <Box className={classes.bannerIcon}>
            <TouchAppOutlinedIcon style={{ fontSize: 32 }} />
          </Box>
          <Box>
            <Typography style={{ fontFamily: typography.fontFamily.heading, fontWeight: 700, fontSize: "1.2rem", color: colors.primary.darkest, marginBottom: "4px" }}>
              Field-Tested with Real Potato Cultivators
            </Typography>
            <Typography variant="body2" style={{ color: colors.text.secondary, maxWidth: "800px" }}>
              Our user interface underwent iterative field design to maximize contrast against direct glare, eliminate confusing sub-menus, and prioritize immediate visual comprehension.
            </Typography>
          </Box>
        </Box>
      </Container>
    </section>
  );
};

export default AccessibilitySection;
