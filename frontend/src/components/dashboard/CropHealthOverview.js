import React from "react";
import { Grid, Typography, Box, makeStyles } from "@material-ui/core";
import EcoOutlinedIcon from "@material-ui/icons/EcoOutlined";
import AssessmentOutlinedIcon from "@material-ui/icons/AssessmentOutlined";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import WarningOutlinedIcon from "@material-ui/icons/WarningOutlined";
import ScheduleOutlinedIcon from "@material-ui/icons/ScheduleOutlined";
import CropFreeIcon from "@material-ui/icons/CropFree";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import PrimaryButton from "../common/PrimaryButton";

const useStyles = makeStyles((theme) => ({
  sectionWrapper: {
    marginBottom: "40px",
  },
  cardRoot: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "32px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "24px",
    paddingBottom: "16px",
    borderBottom: `1px solid ${colors.border.subtle}`,
  },
  titleGroup: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  cropBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.darkest,
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontWeight: 700,
    fontSize: "0.85rem",
    border: `1px solid ${colors.secondary.light}`,
  },
  statBox: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "20px",
    border: `1px solid ${colors.border.light}`,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  statLabel: {
    fontSize: "0.825rem",
    fontWeight: 600,
    color: colors.text.secondary,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: "8px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
  },
  statValue: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.85rem",
    color: colors.primary.darkest,
    lineHeight: 1.1,
  },
  statSubtext: {
    fontSize: "0.775rem",
    color: colors.text.muted,
    marginTop: "6px",
  },
  // Empty State Styles
  emptyStateBox: {
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.lg,
    padding: "48px 24px",
    textAlign: "center",
    border: `1.5px dashed ${colors.border.light}`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyStateIcon: {
    width: "64px",
    height: "64px",
    borderRadius: borderRadius.circle,
    backgroundColor: "#ffffff",
    color: colors.primary.light,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
    boxShadow: shadows.subtle,
    border: `1px solid ${colors.secondary.light}`,
  },
  emptyTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.25rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  emptySubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    color: colors.text.secondary,
    maxWidth: "460px",
    marginBottom: "24px",
    lineHeight: 1.5,
  },
}));

export const CropHealthOverview = ({ scanStats, onScanClick }) => {
  const classes = useStyles();

  // If real user scan statistics exist (e.g. from session or backend database)
  const hasScans = scanStats && scanStats.totalScans > 0;

  return (
    <Box className={classes.sectionWrapper}>
      <ReusableCard padding="none" className={classes.cardRoot}>
        {/* Header / Crop Selection */}
        <Box className={classes.topBar}>
          <Box className={classes.titleGroup}>
            <Typography variant="h5" style={{ fontWeight: 800, color: colors.primary.darkest }}>
              Crop Health Overview
            </Typography>
            <Box className={classes.cropBadge}>
              <EcoOutlinedIcon style={{ fontSize: 18, color: colors.primary.main }} />
              <span>Selected Crop: Potato (Solanum tuberosum)</span>
            </Box>
          </Box>
          <Typography variant="caption" style={{ color: colors.text.muted }}>
            Acreage: 12.5 Acres Active
          </Typography>
        </Box>

        {hasScans ? (
          /* Render Active Statistics Grid */
          <Grid container spacing={3}>
            <Grid item xs={6} md={3}>
              <Box className={classes.statBox}>
                <Typography className={classes.statLabel}>
                  <AssessmentOutlinedIcon style={{ fontSize: 18, color: colors.primary.main }} />
                  Total Scans
                </Typography>
                <Typography className={classes.statValue}>{scanStats.totalScans}</Typography>
                <Typography className={classes.statSubtext}>Leaf samples evaluated</Typography>
              </Box>
            </Grid>

            <Grid item xs={6} md={3}>
              <Box className={classes.statBox}>
                <Typography className={classes.statLabel}>
                  <CheckCircleOutlineIcon style={{ fontSize: 18, color: colors.status.healthy }} />
                  Healthy Predictions
                </Typography>
                <Typography className={classes.statValue} style={{ color: colors.status.healthy }}>
                  {scanStats.healthyScans}
                </Typography>
                <Typography className={classes.statSubtext}>Optimal photosynthetic tissue</Typography>
              </Box>
            </Grid>

            <Grid item xs={6} md={3}>
              <Box className={classes.statBox}>
                <Typography className={classes.statLabel}>
                  <WarningOutlinedIcon style={{ fontSize: 18, color: colors.status.warning }} />
                  Disease Detections
                </Typography>
                <Typography className={classes.statValue} style={{ color: colors.status.warning }}>
                  {scanStats.diseaseScans}
                </Typography>
                <Typography className={classes.statSubtext}>Early / Late Blight cases</Typography>
              </Box>
            </Grid>

            <Grid item xs={6} md={3}>
              <Box className={classes.statBox}>
                <Typography className={classes.statLabel}>
                  <ScheduleOutlinedIcon style={{ fontSize: 18, color: colors.accent.amber }} />
                  Last Scan Date
                </Typography>
                <Typography className={classes.statValue} style={{ fontSize: "1.25rem" }}>
                  {scanStats.lastScanDate || "Today"}
                </Typography>
                <Typography className={classes.statSubtext}>Logged via Vision CNN</Typography>
              </Box>
            </Grid>
          </Grid>
        ) : (
          /* True Empty State - No Fake Stats */
          <Box className={classes.emptyStateBox}>
            <Box className={classes.emptyStateIcon}>
              <EcoOutlinedIcon style={{ fontSize: 32 }} />
            </Box>
            <Typography className={classes.emptyTitle}>
              No crop scans yet.
            </Typography>
            <Typography className={classes.emptySubtitle}>
              Upload your first leaf image to get started. Real-time health statistics, healthy ratios, and blight alerts will populate here as you diagnose your fields.
            </Typography>
            <PrimaryButton
              startIcon={<CropFreeIcon />}
              onClick={onScanClick}
            >
              Scan Your First Leaf
            </PrimaryButton>
          </Box>
        )}
      </ReusableCard>
    </Box>
  );
};

export default CropHealthOverview;
