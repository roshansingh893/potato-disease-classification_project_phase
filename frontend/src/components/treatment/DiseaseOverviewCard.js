import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardMedia,
  makeStyles,
  Chip,
} from "@material-ui/core";
import VisibilityOutlinedIcon from "@material-ui/icons/VisibilityOutlined";
import WbSunnyOutlinedIcon from "@material-ui/icons/WbSunnyOutlined";
import PhoneForwardedOutlinedIcon from "@material-ui/icons/PhoneForwardedOutlined";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import WarningIcon from "@material-ui/icons/Warning";
import ErrorIcon from "@material-ui/icons/Error";
import EcoIcon from "@material-ui/icons/Eco";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import earlyBlightImg from "../../assets/images/early_blight.jpg";
import lateBlightImg from "../../assets/images/late_blight.jpg";
import healthyLeafImg from "../../assets/images/healthy_leaf.jpg";
import { UI_TRANSLATIONS, DISEASE_GUIDANCE } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  cardWrapper: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xxl,
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    overflow: "hidden",
    marginBottom: "36px",
  },
  heroBanner: {
    padding: "32px",
    background: "linear-gradient(135deg, rgba(82, 183, 136, 0.08) 0%, rgba(45, 106, 79, 0.04) 100%)",
    borderBottom: `1px solid ${colors.border.subtle}`,
    [theme.breakpoints.down("sm")]: {
      padding: "24px 16px",
    },
  },
  leafImage: {
    width: "100%",
    height: "220px",
    borderRadius: borderRadius.lg,
    objectFit: "cover",
    border: `2px solid ${colors.border.light}`,
    boxShadow: shadows.subtle,
  },
  badgeEarly: {
    backgroundColor: "rgba(224, 122, 95, 0.12)",
    color: colors.status.warning,
    fontWeight: 700,
    borderRadius: borderRadius.pill,
    padding: "4px 12px",
    marginBottom: "8px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  badgeLate: {
    backgroundColor: "rgba(189, 43, 43, 0.12)",
    color: colors.status.danger,
    fontWeight: 700,
    borderRadius: borderRadius.pill,
    padding: "4px 12px",
    marginBottom: "8px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  badgeHealthy: {
    backgroundColor: "rgba(45, 106, 79, 0.12)",
    color: colors.status.healthy,
    fontWeight: 700,
    borderRadius: borderRadius.pill,
    padding: "4px 12px",
    marginBottom: "8px",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
  diseaseTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.85rem",
    color: colors.primary.darkest,
    lineHeight: 1.2,
    marginBottom: "4px",
  },
  vernacularSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    fontWeight: 600,
    color: colors.secondary.dark,
    marginBottom: "6px",
  },
  scientificName: {
    fontFamily: typography.fontFamily.primary,
    fontStyle: "italic",
    fontSize: "0.9rem",
    color: colors.text.muted,
    marginBottom: "14px",
  },
  summaryText: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1rem",
    color: colors.text.primary,
    lineHeight: 1.65,
  },
  detailsSection: {
    padding: "32px",
    [theme.breakpoints.down("sm")]: {
      padding: "24px 16px",
    },
  },
  infoColumn: {
    backgroundColor: colors.background.paper,
    borderRadius: borderRadius.lg,
    padding: "20px",
    border: `1px solid ${colors.border.subtle}`,
    height: "100%",
    display: "flex",
    flexDirection: "column",
  },
  columnHeader: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "14px",
    paddingBottom: "10px",
    borderBottom: `1.5px solid ${colors.secondary.surface}`,
  },
  columnIconBox: {
    width: "36px",
    height: "36px",
    borderRadius: borderRadius.sm,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  columnTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.05rem",
    color: colors.primary.darkest,
  },
  itemList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  itemBullet: {
    fontSize: "0.875rem",
    color: colors.text.secondary,
    lineHeight: 1.5,
    display: "flex",
    alignItems: "flex-start",
    gap: "8px",
    "& svg": {
      fontSize: "18px",
      marginTop: "2px",
      flexShrink: 0,
      color: colors.secondary.main,
    },
  },
}));

export const DiseaseOverviewCard = ({ selectedDisease, currentLang }) => {
  const classes = useStyles();
  const ui = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;
  const diseaseData = DISEASE_GUIDANCE[selectedDisease] || DISEASE_GUIDANCE["Early Blight"];
  const localized = diseaseData.translations[currentLang] || diseaseData.translations.en;

  const getImage = () => {
    if (selectedDisease === "Early Blight") return earlyBlightImg;
    if (selectedDisease === "Late Blight") return lateBlightImg;
    return healthyLeafImg;
  };

  const getBadge = () => {
    if (selectedDisease === "Early Blight") {
      return (
        <span className={classes.badgeEarly}>
          <WarningIcon style={{ fontSize: 16 }} />
          Moderate Fungal Alert
        </span>
      );
    }
    if (selectedDisease === "Late Blight") {
      return (
        <span className={classes.badgeLate}>
          <ErrorIcon style={{ fontSize: 16 }} />
          Critical Blight Outbreak Alert
        </span>
      );
    }
    return (
      <span className={classes.badgeHealthy}>
        <EcoIcon style={{ fontSize: 16 }} />
        Optimal Canopy Physiology
      </span>
    );
  };

  return (
    <Box className={classes.cardWrapper}>
      {/* Top Hero Section: Photo & Vernacular Name */}
      <Box className={classes.heroBanner}>
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={4}>
            <img
              src={getImage()}
              alt={localized.title}
              className={classes.leafImage}
            />
          </Grid>
          <Grid item xs={12} md={8}>
            {getBadge()}
            <Typography variant="h2" className={classes.diseaseTitle}>
              {localized.title}
            </Typography>
            <Typography className={classes.vernacularSubtitle}>
              {localized.vernacularName}
            </Typography>
            <Typography className={classes.scientificName}>
              Pathogen: {diseaseData.scientificName}
            </Typography>
            <Typography className={classes.summaryText}>
              {localized.summary}
            </Typography>
          </Grid>
        </Grid>
      </Box>

      {/* 3 Structured Panels: Symptoms, Conditions, Escalation */}
      <Box className={classes.detailsSection}>
        <Grid container spacing={3}>
          {/* Symptoms Panel */}
          <Grid item xs={12} md={4}>
            <Box className={classes.infoColumn}>
              <Box className={classes.columnHeader}>
                <Box className={classes.columnIconBox}>
                  <VisibilityOutlinedIcon style={{ fontSize: 20 }} />
                </Box>
                <Typography className={classes.columnTitle}>
                  {ui.symptomsTitle}
                </Typography>
              </Box>
              <ul className={classes.itemList}>
                {localized.symptoms.map((symptom, idx) => (
                  <li key={idx} className={classes.itemBullet}>
                    <CheckCircleOutlineIcon />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </Box>
          </Grid>

          {/* Conditions Panel */}
          <Grid item xs={12} md={4}>
            <Box className={classes.infoColumn}>
              <Box className={classes.columnHeader}>
                <Box className={classes.columnIconBox}>
                  <WbSunnyOutlinedIcon style={{ fontSize: 20 }} />
                </Box>
                <Typography className={classes.columnTitle}>
                  {ui.conditionsTitle}
                </Typography>
              </Box>
              <ul className={classes.itemList}>
                {localized.conditions.map((cond, idx) => (
                  <li key={idx} className={classes.itemBullet}>
                    <CheckCircleOutlineIcon />
                    <span>{cond}</span>
                  </li>
                ))}
              </ul>
            </Box>
          </Grid>

          {/* When to Call Expert Panel */}
          <Grid item xs={12} md={4}>
            <Box className={classes.infoColumn}>
              <Box className={classes.columnHeader}>
                <Box className={classes.columnIconBox} style={{ color: colors.status.warning }}>
                  <PhoneForwardedOutlinedIcon style={{ fontSize: 20 }} />
                </Box>
                <Typography className={classes.columnTitle}>
                  {ui.whenToCallTitle}
                </Typography>
              </Box>
              <ul className={classes.itemList}>
                {localized.whenToCall.map((item, idx) => (
                  <li key={idx} className={classes.itemBullet}>
                    <CheckCircleOutlineIcon style={{ color: colors.status.warning }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default DiseaseOverviewCard;

