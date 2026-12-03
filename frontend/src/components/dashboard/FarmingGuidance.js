import React from "react";
import { Grid, Typography, Box, makeStyles } from "@material-ui/core";
import SearchOutlinedIcon from "@material-ui/icons/SearchOutlined";
import SecurityOutlinedIcon from "@material-ui/icons/SecurityOutlined";
import InvertColorsOutlinedIcon from "@material-ui/icons/InvertColorsOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import SecondaryButton from "../common/SecondaryButton";
import MenuBookIcon from "@material-ui/icons/MenuBookOutlined";

const useStyles = makeStyles((theme) => ({
  sectionWrapper: {
    marginBottom: "40px",
  },
  heading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.45rem",
    color: colors.primary.darkest,
    marginBottom: "20px",
  },
  guidanceCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "28px 24px",
    border: `1.5px solid ${colors.border.subtle}`,
    height: "100%",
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
    fontSize: "1.2rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "16px",
  },
  bulletList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    borderTop: `1px solid ${colors.border.subtle}`,
    paddingTop: "12px",
  },
  bulletItem: {
    fontSize: "0.825rem",
    color: colors.text.primary,
    fontWeight: 600,
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    marginBottom: "6px",
    "&::before": {
      content: '"•"',
      color: colors.secondary.main,
      fontWeight: 800,
      fontSize: "1rem",
      lineHeight: 1,
    },
  },
}));

const GUIDANCE_TOPICS = [
  {
    icon: SearchOutlinedIcon,
    title: "Crop Monitoring Tips",
    badge: "Field Scouting",
    description:
      "Perform early morning visual scouts twice a week when dew reveals fungal mycelium and early target-spot concentric rings on lower canopy leaves.",
    points: [
      "Inspect leaf undersides in shady, low-lying farm pockets",
      "Check 10 random plants across a zig-zag field transect",
      "Upload symptomatic leaves to KisanAI at first sign of spots",
    ],
  },
  {
    icon: SecurityOutlinedIcon,
    title: "Disease Prevention",
    badge: "Preventive Care",
    description:
      "Protect future tuber yields through proper biological hygiene, soil aeration, and crop rotation without relying solely on emergency measures.",
    points: [
      "Use certified disease-free seed tubers (e.g. CPRI varieties)",
      "Rotate fields away from solanaceous crops (tomato/eggplant)",
      "Maintain 60cm row spacing for optimal canopy airflow",
    ],
  },
  {
    icon: InvertColorsOutlinedIcon,
    title: "Healthy Farming Practices",
    badge: "Water & Soil",
    description:
      "Irrigation management is the single most decisive factor influencing blight outbreaks. Keep foliage dry to suppress fungal spore germination.",
    points: [
      "Adopt furrow or drip irrigation instead of overhead sprinklers",
      "Irrigate early in the morning so sun evaporates residual wetness",
      "Build high ridges around potato mounds to prevent tuber rot",
    ],
  },
];

export const FarmingGuidance = ({ onGuidanceClick }) => {
  const classes = useStyles();

  return (
    <Box className={classes.sectionWrapper}>
      <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" style={{ marginBottom: "20px" }}>
        <Typography variant="h5" className={classes.heading} style={{ marginBottom: 0 }}>
          Farming Guidance & Field Protocols
        </Typography>
        {onGuidanceClick && (
          <SecondaryButton
            size="small"
            startIcon={<MenuBookIcon />}
            onClick={() => onGuidanceClick("Early Blight")}
          >
            Disease Treatment Protocols
          </SecondaryButton>
        )}
      </Box>

      <Grid container spacing={3} alignItems="stretch">
        {GUIDANCE_TOPICS.map((topic, idx) => {
          const IconComponent = topic.icon;
          return (
            <Grid item xs={12} md={4} key={idx}>
              <ReusableCard padding="none" className={classes.guidanceCard}>
                <Box className={classes.iconBox}>
                  <IconComponent style={{ fontSize: 28 }} />
                </Box>
                <Typography className={classes.cardTitle}>{topic.title}</Typography>
                <Typography className={classes.cardDesc}>{topic.description}</Typography>

                <ul className={classes.bulletList}>
                  {topic.points.map((pt, pIdx) => (
                    <li key={pIdx} className={classes.bulletItem}>
                      {pt}
                    </li>
                  ))}
                </ul>
              </ReusableCard>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
};

export default FarmingGuidance;
