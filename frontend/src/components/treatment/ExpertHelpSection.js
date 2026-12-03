import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  makeStyles,
} from "@material-ui/core";
import PhoneInTalkIcon from "@material-ui/icons/PhoneInTalk";
import LocationOnOutlinedIcon from "@material-ui/icons/LocationOnOutlined";
import ChatOutlinedIcon from "@material-ui/icons/ChatOutlined";
import AssignmentTurnedInOutlinedIcon from "@material-ui/icons/AssignmentTurnedInOutlined";
import OpenInNewIcon from "@material-ui/icons/OpenInNew";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import { UI_TRANSLATIONS } from "../../data/guidanceContent";

const useStyles = makeStyles((theme) => ({
  sectionContainer: {
    marginBottom: "48px",
  },
  sectionTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.75rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  sectionSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    color: colors.text.secondary,
    marginBottom: "24px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    padding: "26px 22px",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "all 0.25s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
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
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.2rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.875rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "20px",
    flexGrow: 1,
  },
  checklist: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 18px 0",
    fontSize: "0.8rem",
    color: colors.text.primary,
    "& li": {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "6px",
    },
  },
  phoneHighlight: {
    display: "inline-block",
    backgroundColor: "rgba(45, 106, 79, 0.08)",
    color: colors.primary.darkest,
    fontWeight: 800,
    fontFamily: typography.fontFamily.heading,
    padding: "4px 10px",
    borderRadius: borderRadius.sm,
    fontSize: "1.1rem",
    letterSpacing: "0.03em",
    marginBottom: "12px",
  },
}));

export const ExpertHelpSection = ({ currentLang, onNavigateTab }) => {
  const classes = useStyles();
  const ui = UI_TRANSLATIONS[currentLang] || UI_TRANSLATIONS.en;

  return (
    <Box className={classes.sectionContainer}>
      <Typography variant="h2" className={classes.sectionTitle}>
        {ui.tabHelp}
      </Typography>
      <Typography className={classes.sectionSubtitle}>
        Connect with verified Indian agricultural extension networks, call certified toll-free agronomists, or converse with KisanAI.
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {/* Option 1: Kisan Call Center (Government of India) */}
        <Grid item xs={12} md={4}>
          <Box className={classes.card}>
            <Box>
              <Box className={classes.iconBox} style={{ color: colors.status.healthy }}>
                <PhoneInTalkIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Kisan Call Center (KCC)
              </Typography>
              <Box className={classes.phoneHighlight}>
                1800-180-1551
              </Box>
              <Typography className={classes.cardDesc}>
                Official Ministry of Agriculture & Farmers Welfare toll-free helpline. Free consultation with agronomists in 22 regional languages, active daily 6:00 AM – 10:00 PM.
              </Typography>
            </Box>

            <PrimaryButton
              fullWidth
              startIcon={<PhoneInTalkIcon />}
              href="tel:18001801551"
            >
              Call 1800-180-1551 (Toll-Free)
            </PrimaryButton>
          </Box>
        </Grid>

        {/* Option 2: Locate Local KVK */}
        <Grid item xs={12} md={4}>
          <Box className={classes.card}>
            <Box>
              <Box className={classes.iconBox} style={{ color: colors.secondary.dark }}>
                <LocationOnOutlinedIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Locate Nearby KVK (कृषि विज्ञान केंद्र)
              </Typography>
              <Typography className={classes.cardDesc}>
                Over 730 district Krishi Vigyan Kendras across India provide on-field diagnostic testing, soil health verification, and certified fungicide recommendations.
              </Typography>

              <Typography style={{ fontSize: "0.8rem", fontWeight: 700, marginBottom: "6px" }}>
                What to bring for diagnosis:
              </Typography>
              <ul className={classes.checklist}>
                <li>
                  <AssignmentTurnedInOutlinedIcon style={{ fontSize: 16, color: colors.secondary.main }} />
                  3-4 symptomatic leaves in a dry paper bag (not plastic)
                </li>
                <li>
                  <AssignmentTurnedInOutlinedIcon style={{ fontSize: 16, color: colors.secondary.main }} />
                  Close-up photos of your affected plot on your phone
                </li>
                <li>
                  <AssignmentTurnedInOutlinedIcon style={{ fontSize: 16, color: colors.secondary.main }} />
                  Potato variety name and date of planting
                </li>
              </ul>
            </Box>

            <SecondaryButton
              fullWidth
              endIcon={<OpenInNewIcon />}
              href="https://kvk.icar.gov.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              Search ICAR KVK Directory
            </SecondaryButton>
          </Box>
        </Grid>

        {/* Option 3: Talk to KisanAI */}
        <Grid item xs={12} md={4}>
          <Box className={classes.card}>
            <Box>
              <Box className={classes.iconBox} style={{ color: colors.primary.main }}>
                <ChatOutlinedIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Talk to KisanAI
              </Typography>
              <Typography className={classes.cardDesc}>
                Have specific questions about irrigation timing, crop rotation alternatives, or ridge preparation? Converse with our smart multilingual agricultural assistant.
              </Typography>
            </Box>

            <SecondaryButton
              fullWidth
              startIcon={<ChatOutlinedIcon />}
              onClick={() => onNavigateTab && onNavigateTab("ai-assistant")}
            >
              {ui.askAIBtn}
            </SecondaryButton>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ExpertHelpSection;

