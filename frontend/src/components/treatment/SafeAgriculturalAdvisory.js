import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  makeStyles,
} from "@material-ui/core";
import EcoOutlinedIcon from "@material-ui/icons/EcoOutlined";
import SecurityOutlinedIcon from "@material-ui/icons/SecurityOutlined";
import WarningOutlinedIcon from "@material-ui/icons/WarningOutlined";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import { UI_TRANSLATIONS, DISEASE_GUIDANCE } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  sectionContainer: {
    marginBottom: "40px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xxl,
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    padding: "32px",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    [theme.breakpoints.down("xs")]: {
      padding: "20px 16px",
    },
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "16px",
  },
  iconBoxCultural: {
    width: "44px",
    height: "44px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.secondary.light}`,
  },
  iconBoxChemical: {
    width: "44px",
    height: "44px",
    borderRadius: borderRadius.md,
    backgroundColor: "rgba(224, 122, 95, 0.12)",
    color: colors.status.warning,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid rgba(224, 122, 95, 0.3)`,
  },
  title: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.25rem",
    color: colors.primary.darkest,
  },
  warningCallout: {
    backgroundColor: "rgba(224, 122, 95, 0.08)",
    borderLeft: `4px solid ${colors.status.warning}`,
    padding: "16px",
    borderRadius: borderRadius.md,
    marginBottom: "20px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
  },
  warningText: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.875rem",
    color: colors.text.primary,
    lineHeight: 1.6,
  },
  pointsList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    flexGrow: 1,
  },
  pointItem: {
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.55,
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    "& svg": {
      fontSize: "20px",
      marginTop: "2px",
      flexShrink: 0,
    },
  },
  footerNote: {
    marginTop: "20px",
    paddingTop: "14px",
    borderTop: `1px solid ${colors.border.subtle}`,
    fontSize: "0.8rem",
    color: colors.text.muted,
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
}));

export const SafeAgriculturalAdvisory = ({ selectedDisease, currentLang }) => {
  const classes = useStyles();
  const ui = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;
  const diseaseData = DISEASE_GUIDANCE[selectedDisease] || DISEASE_GUIDANCE["Early Blight"];
  const localized = diseaseData.translations[currentLang] || diseaseData.translations.en;

  return (
    <Box className={classes.sectionContainer}>
      <Grid container spacing={3} alignItems="stretch">
        {/* Left Column: Cultural & Preventive Field Hygiene */}
        <Grid item xs={12} md={6}>
          <Box className={classes.card}>
            <Box className={classes.headerRow}>
              <Box className={classes.iconBoxCultural}>
                <EcoOutlinedIcon style={{ fontSize: 24 }} />
              </Box>
              <Typography variant="h3" className={classes.title}>
                {ui.culturalTitle}
              </Typography>
            </Box>

            <ul className={classes.pointsList}>
              {localized.culturalPractices.map((practice, idx) => (
                <li key={idx} className={classes.pointItem}>
                  <CheckCircleOutlineIcon style={{ color: colors.secondary.main }} />
                  <span>{practice}</span>
                </li>
              ))}
            </ul>

            <Box className={classes.footerNote}>
              <VerifiedUserIcon style={{ fontSize: 16, color: colors.secondary.dark }} />
              <span>Certified agronomy standards by ICAR-CPRI (Central Potato Research Institute)</span>
            </Box>
          </Box>
        </Grid>

        {/* Right Column: Safe Chemical Advisory & Regulatory Disclaimers */}
        <Grid item xs={12} md={6}>
          <Box className={classes.card}>
            <Box className={classes.headerRow}>
              <Box className={classes.iconBoxChemical}>
                <SecurityOutlinedIcon style={{ fontSize: 24 }} />
              </Box>
              <Typography variant="h3" className={classes.title}>
                {ui.chemicalTitle}
              </Typography>
            </Box>

            {/* Critical Farmer Safety Warning Box */}
            <Box className={classes.warningCallout}>
              <WarningOutlinedIcon style={{ fontSize: 24, color: colors.status.warning, flexShrink: 0 }} />
              <Typography className={classes.warningText}>
                {ui.chemicalWarning}
              </Typography>
            </Box>

            <ul className={classes.pointsList}>
              {localized.chemicalAdvisory.map((point, idx) => (
                <li key={idx} className={classes.pointItem}>
                  <CheckCircleOutlineIcon style={{ color: colors.status.warning }} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <Box className={classes.footerNote}>
              <VerifiedUserIcon style={{ fontSize: 16, color: colors.status.warning }} />
              <span>Label registration under Central Insecticides Board & Registration Committee (CIBRC)</span>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SafeAgriculturalAdvisory;

