import React from "react";
import { Grid, Typography, Box, makeStyles } from "@material-ui/core";
import CropFreeIcon from "@material-ui/icons/CropFree";
import MicIcon from "@material-ui/icons/Mic";
import EcoIcon from "@material-ui/icons/Eco";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

import leafImg from "../../assets/images/healthy_leaf.jpg";
import voiceImg from "../../assets/images/voice_assistant.jpg";
import cropHealthImg from "../../assets/images/crop_health.jpg";

const useStyles = makeStyles((theme) => ({
  sectionWrapper: {
    marginBottom: "40px",
  },
  actionCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1.5px solid ${colors.border.subtle}`,
    overflow: "hidden",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
    },
  },
  imageWrapper: {
    height: "170px",
    backgroundColor: colors.background.default,
    overflow: "hidden",
    position: "relative",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.4s ease",
    },
    "$actionCard:hover & img": {
      transform: "scale(1.05)",
    },
  },
  cardBadge: {
    position: "absolute",
    top: "14px",
    right: "14px",
    backgroundColor: "rgba(8, 28, 21, 0.85)",
    backdropFilter: "blur(6px)",
    color: "#ffffff",
    padding: "4px 10px",
    borderRadius: borderRadius.pill,
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.03em",
    display: "flex",
    alignItems: "center",
    gap: "5px",
  },
  contentWrapper: {
    padding: "24px 22px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    justifyContent: "space-between",
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.3rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.55,
    marginBottom: "20px",
    flexGrow: 1,
  },
}));

export const QuickActions = ({ onScanClick, onAIClick, onMyFarmClick }) => {
  const classes = useStyles();

  return (
    <Box className={classes.sectionWrapper}>
      <Grid container spacing={3} alignItems="stretch">
        {/* 1. Scan Your Crop Card */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.actionCard}>
            <Box className={classes.imageWrapper}>
              <img src={leafImg} alt="Potato Leaf Diagnostic Scanner" />
              <Box className={classes.cardBadge}>
                <CropFreeIcon style={{ fontSize: 14, color: colors.secondary.light }} />
                <span>Instant Vision AI</span>
              </Box>
            </Box>
            <Box className={classes.contentWrapper}>
              <Box>
                <Typography className={classes.cardTitle}>Scan Your Crop</Typography>
                <Typography className={classes.cardDesc}>
                  Capture or upload a potato leaf photo to diagnose Early Blight, Late Blight, or verify healthy crop foliage with Grad-CAM visual heatmaps.
                </Typography>
              </Box>
              <PrimaryButton
                fullWidth
                startIcon={<CropFreeIcon />}
                onClick={onScanClick}
              >
                Scan Now
              </PrimaryButton>
            </Box>
          </ReusableCard>
        </Grid>

        {/* 2. Talk to KisanAI Card */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.actionCard}>
            <Box className={classes.imageWrapper}>
              <img src={voiceImg} alt="Conversational Voice Assistant" />
              <Box className={classes.cardBadge}>
                <MicIcon style={{ fontSize: 14, color: colors.accent.amber }} />
                <span>Voice & Dialect</span>
              </Box>
            </Box>
            <Box className={classes.contentWrapper}>
              <Box>
                <Typography className={classes.cardTitle}>Talk to KisanAI</Typography>
                <Typography className={classes.cardDesc}>
                  Ask practical questions regarding fungicide spray schedules, blight mitigation steps, or soil nutrition in Hindi, Punjabi, or English.
                </Typography>
              </Box>
              <SecondaryButton
                fullWidth
                startIcon={<MicIcon />}
                onClick={onAIClick}
              >
                Start Conversation
              </SecondaryButton>
            </Box>
          </ReusableCard>
        </Grid>

        {/* 3. My Crop Health Card */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.actionCard}>
            <Box className={classes.imageWrapper}>
              <img src={cropHealthImg} alt="Field Acreage Health Overview" />
              <Box className={classes.cardBadge}>
                <EcoIcon style={{ fontSize: 14, color: colors.secondary.main }} />
                <span>Plot Tracking</span>
              </Box>
            </Box>
            <Box className={classes.contentWrapper}>
              <Box>
                <Typography className={classes.cardTitle}>My Crop Health</Typography>
                <Typography className={classes.cardDesc}>
                  Track your potato variety plots, log historical observations, and view seasonal foliage trends to optimize harvest maturity.
                </Typography>
              </Box>
              <SecondaryButton
                fullWidth
                startIcon={<EcoIcon />}
                onClick={onMyFarmClick}
              >
                View My Farm
              </SecondaryButton>
            </Box>
          </ReusableCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default QuickActions;
