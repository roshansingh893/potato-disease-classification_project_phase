import React, { useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import MicIcon from "@material-ui/icons/Mic";
import VolumeUpOutlinedIcon from "@material-ui/icons/VolumeUpOutlined";
import ChatOutlinedIcon from "@material-ui/icons/ChatOutlined";
import CloseIcon from "@material-ui/icons/Close";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import voiceIllustration from "../../assets/images/voice_assistant.jpg";

const useStyles = makeStyles((theme) => ({
  sectionRoot: {
    paddingTop: "48px",
    paddingBottom: "64px",
    position: "relative",
  },
  promoBanner: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1.5px solid ${colors.secondary.light}`,
    boxShadow: shadows.card,
    overflow: "hidden",
    position: "relative",
    backgroundImage: `radial-gradient(circle at 100% 0%, rgba(82, 183, 136, 0.08) 0%, transparent 50%)`,
  },
  contentWrapper: {
    padding: "56px 48px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    height: "100%",
    [theme.breakpoints.down("sm")]: {
      padding: "36px 24px",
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
  mainHeading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.4rem",
    color: colors.primary.darkest,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
    marginBottom: "16px",
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.85rem",
    },
  },
  description: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    color: colors.text.secondary,
    lineHeight: 1.65,
    marginBottom: "28px",
  },
  imageBox: {
    height: "100%",
    minHeight: "380px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    backgroundColor: colors.background.default,
    "& img": {
      maxWidth: "340px",
      width: "100%",
      height: "auto",
      borderRadius: borderRadius.xl,
      boxShadow: shadows.hover,
      display: "block",
    },
  },
  languagePillContainer: {
    display: "flex",
    gap: "8px",
    flexWrap: "wrap",
    marginBottom: "28px",
  },
  langPill: {
    backgroundColor: colors.background.warmCream,
    color: colors.primary.dark,
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontSize: "0.85rem",
    fontWeight: 600,
    border: `1px solid ${colors.border.light}`,
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  audioFeatureRow: {
    display: "flex",
    gap: "16px",
    marginBottom: "32px",
    flexWrap: "wrap",
  },
  audioFeatureBox: {
    backgroundColor: colors.secondary.surface,
    border: `1px solid ${colors.secondary.light}`,
    borderRadius: borderRadius.md,
    padding: "10px 16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    color: colors.primary.darkest,
    fontSize: "0.875rem",
    fontWeight: 600,
  },
  dialogPaper: {
    borderRadius: borderRadius.lg,
    padding: "16px",
    maxWidth: "520px",
  },
}));

const SUPPORTED_LANGUAGES = [
  { name: "Hindi", native: "हिन्दी" },
  { name: "Punjabi", native: "ਪੰਜਾਬੀ" },
  { name: "Bengali", native: "বাংলা" },
  { name: "Telugu", native: "తెలుగు" },
  { name: "Marathi", native: "मराठी" },
  { name: "English", native: "English" },
];

export const AIAssistantPromoSection = ({ onScanClick }) => {
  const classes = useStyles();
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <section className={classes.sectionRoot} id="ai-assistant-section">
      <Container maxWidth="xl">
        <Box className={classes.promoBanner}>
          <Grid container alignItems="stretch">
            {/* Left Content */}
            <Grid item xs={12} md={7}>
              <Box className={classes.contentWrapper}>
                <Box className={classes.badge}>
                  <MicIcon style={{ fontSize: 16 }} />
                  Voice & Conversational AI
                </Box>

                <Typography variant="h2" className={classes.mainHeading}>
                  Your Farming Questions, Answered in Your Language.
                </Typography>

                <Typography className={classes.description}>
                  No complicated technical manuals or complex typing. Indian farmers can speak directly to KisanAI in their native tongue or send a voice note to get instant clarity on fungicide sprays, rain forecasts, and blight mitigation.
                </Typography>

                {/* Regional Languages Supported */}
                <Box className={classes.languagePillContainer}>
                  {SUPPORTED_LANGUAGES.map((lang, idx) => (
                    <Box key={idx} className={classes.langPill}>
                      <span>{lang.native}</span>
                      <span style={{ fontSize: "0.75rem", color: colors.text.muted }}>({lang.name})</span>
                    </Box>
                  ))}
                </Box>

                {/* Audio Concept Badges */}
                <Box className={classes.audioFeatureRow}>
                  <Box className={classes.audioFeatureBox}>
                    <VolumeUpOutlinedIcon style={{ color: colors.primary.main }} />
                    <span>Speaks Back in Clear Audio</span>
                  </Box>
                  <Box className={classes.audioFeatureBox}>
                    <ChatOutlinedIcon style={{ color: colors.primary.main }} />
                    <span>Understands Dialects & Voice Notes</span>
                  </Box>
                </Box>

                <Box display="flex" gap="14px" flexWrap="wrap">
                  <PrimaryButton
                    size="large"
                    startIcon={<MicIcon />}
                    onClick={() => setDemoOpen(true)}
                  >
                    Talk to KisanAI
                  </PrimaryButton>
                  <SecondaryButton
                    size="large"
                    onClick={onScanClick}
                  >
                    Scan Potato Leaf
                  </SecondaryButton>
                </Box>
              </Box>
            </Grid>

            {/* Right Image */}
            <Grid item xs={12} md={5}>
              <Box className={classes.imageBox}>
                <img
                  src={voiceIllustration}
                  alt="KisanAI Voice Assistant Microphone Illustration"
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Container>

      {/* Voice Assistant Demo Dialog */}
      <Dialog
        open={demoOpen}
        onClose={() => setDemoOpen(false)}
        classes={{ paper: classes.dialogPaper }}
        aria-labelledby="voice-assistant-dialog"
      >
        <Box display="flex" justifyContent="space-between" alignItems="center" p={1}>
          <Box display="flex" alignItems="center" gap="10px">
            <MicIcon style={{ color: colors.primary.main, fontSize: 28 }} />
            <Typography variant="h6" style={{ fontWeight: 800, color: colors.primary.darkest }}>
              KisanAI Voice Assistant
            </Typography>
          </Box>
          <IconButton onClick={() => setDemoOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <DialogContent style={{ padding: "16px 8px", textAlign: "center" }}>
          <Box
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              backgroundColor: colors.secondary.surface,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px auto",
              border: `2px solid ${colors.secondary.light}`,
            }}
          >
            <MicIcon style={{ fontSize: 36, color: colors.primary.main }} />
          </Box>
          <Typography variant="h6" style={{ fontWeight: 700, marginBottom: 8, color: colors.primary.darkest }}>
            "बोलिए, हम आपकी क्या सहायता कर सकते हैं?"
          </Typography>
          <Typography variant="body2" style={{ color: colors.text.secondary, marginBottom: 20 }}>
            The KisanAI voice assistant is preparing for full deployment in the next development phase. Currently, you can perform full potato leaf disease diagnosis and Grad-CAM neural explanations right now!
          </Typography>

          <Box
            style={{
              backgroundColor: colors.background.warmCream,
              borderRadius: borderRadius.md,
              padding: "12px 16px",
              textAlign: "left",
              marginBottom: 16,
              border: `1px solid ${colors.border.light}`,
            }}
          >
            <Typography style={{ fontSize: "0.8rem", fontWeight: 700, color: colors.primary.main, marginBottom: 6 }}>
              Sample Voice Queries Supported:
            </Typography>
            <Typography variant="caption" display="block" style={{ color: colors.text.secondary }}>
              • "Meri aaloo ki patti par kaale chhalle kyu ban rahe hain?" (Hindi)
            </Typography>
            <Typography variant="caption" display="block" style={{ color: colors.text.secondary }}>
              • "What is the best time to spray Mancozeb for Late Blight?" (English)
            </Typography>
          </Box>
        </DialogContent>

        <DialogActions>
          <SecondaryButton onClick={() => setDemoOpen(false)}>
            Close
          </SecondaryButton>
          <PrimaryButton
            onClick={() => {
              setDemoOpen(false);
              onScanClick();
            }}
          >
            Try Leaf Disease Scan
          </PrimaryButton>
        </DialogActions>
      </Dialog>
    </section>
  );
};

export default AIAssistantPromoSection;
