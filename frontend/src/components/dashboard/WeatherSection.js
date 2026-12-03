import React from "react";
import { Grid, Typography, Box, makeStyles } from "@material-ui/core";
import CloudQueueOutlinedIcon from "@material-ui/icons/CloudQueueOutlined";
import OpacityOutlinedIcon from "@material-ui/icons/OpacityOutlined";
import WbSunnyOutlinedIcon from "@material-ui/icons/WbSunnyOutlined";
import RoomOutlinedIcon from "@material-ui/icons/RoomOutlined";
import NotificationImportantOutlinedIcon from "@material-ui/icons/NotificationImportantOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import SecondaryButton from "../common/SecondaryButton";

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
    marginBottom: "20px",
    flexWrap: "wrap",
    gap: "12px",
  },
  heading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.45rem",
    color: colors.primary.darkest,
  },
  locationBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    backgroundColor: colors.background.warmCream,
    color: colors.text.secondary,
    padding: "4px 12px",
    borderRadius: borderRadius.pill,
    fontSize: "0.8rem",
    fontWeight: 600,
    border: `1px solid ${colors.border.light}`,
  },
  statusNoticeBox: {
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.lg,
    padding: "24px 28px",
    border: `1.5px dashed ${colors.border.light}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    marginBottom: "24px",
    [theme.breakpoints.down("xs")]: {
      padding: "20px 16px",
    },
  },
  noticeContent: {
    display: "flex",
    alignItems: "flex-start",
    gap: "14px",
    maxWidth: "700px",
  },
  noticeText: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.925rem",
    color: colors.text.secondary,
    lineHeight: 1.5,
  },
  metricBox: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "20px",
    border: `1px solid ${colors.border.light}`,
    height: "100%",
    opacity: 0.85,
  },
  metricLabel: {
    fontSize: "0.8rem",
    fontWeight: 700,
    color: colors.text.muted,
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    marginBottom: "8px",
  },
  metricPlaceholder: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.4rem",
    color: colors.primary.darkest,
  },
  advisoryBox: {
    backgroundColor: colors.secondary.surface,
    borderRadius: borderRadius.lg,
    padding: "16px 20px",
    border: `1px solid ${colors.secondary.light}`,
    marginTop: "20px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: colors.primary.darkest,
  },
}));

export const WeatherSection = () => {
  const classes = useStyles();

  return (
    <Box className={classes.sectionWrapper}>
      <ReusableCard padding="none" className={classes.cardRoot}>
        <Box className={classes.topBar}>
          <Box display="flex" alignItems="center" gap="10px">
            <CloudQueueOutlinedIcon style={{ color: colors.primary.main, fontSize: 28 }} />
            <Typography variant="h5" className={classes.heading}>
              Microclimate & Weather Advisory
            </Typography>
          </Box>

          <Box className={classes.locationBadge}>
            <RoomOutlinedIcon style={{ fontSize: 16, color: colors.accent.amber }} />
            <span>Farm GPS: Auto-Detection Pending</span>
          </Box>
        </Box>

        {/* Clear, Honest Empty State Banner (No Fake Numbers) */}
        <Box className={classes.statusNoticeBox}>
          <Box className={classes.noticeContent}>
            <NotificationImportantOutlinedIcon style={{ color: colors.accent.amber, fontSize: 26, marginTop: 2 }} />
            <Box>
              <Typography style={{ fontWeight: 700, color: colors.primary.darkest, marginBottom: 2 }}>
                Weather Service Integration Ready
              </Typography>
              <Typography className={classes.noticeText}>
                Weather information will be available after location and weather service setup. Microclimate models will calculate blight infection humidity windows once connected.
              </Typography>
            </Box>
          </Box>
          <SecondaryButton size="small">
            Set Farm Coordinates
          </SecondaryButton>
        </Box>

        {/* Prepared Layout Structure for Future Weather API Payload */}
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Box className={classes.metricBox}>
              <Typography className={classes.metricLabel}>
                <WbSunnyOutlinedIcon style={{ fontSize: 18 }} />
                Field Temperature
              </Typography>
              <Typography className={classes.metricPlaceholder}>-- °C</Typography>
              <Typography variant="caption" style={{ color: colors.text.muted }}>
                Awaiting sensor / forecast feed
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box className={classes.metricBox}>
              <Typography className={classes.metricLabel}>
                <OpacityOutlinedIcon style={{ fontSize: 18 }} />
                Relative Humidity
              </Typography>
              <Typography className={classes.metricPlaceholder}>-- %</Typography>
              <Typography variant="caption" style={{ color: colors.text.muted }}>
                Critical threshold: &gt;90% RH for Late Blight
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Box className={classes.metricBox}>
              <Typography className={classes.metricLabel}>
                <CloudQueueOutlinedIcon style={{ fontSize: 18 }} />
                Rain Probability
              </Typography>
              <Typography className={classes.metricPlaceholder}>-- %</Typography>
              <Typography variant="caption" style={{ color: colors.text.muted }}>
                Forecasts 24h precipitation risk
              </Typography>
            </Box>
          </Grid>
        </Grid>

        <Box className={classes.advisoryBox}>
          <Typography variant="body2" style={{ fontWeight: 600 }}>
            <strong>Foliage Alert Framework:</strong> When configured, this section monitors continuous leaf wetness hours. 10 hours of consecutive wetness at 15°C–20°C automatically issues a high-priority Late Blight warning.
          </Typography>
        </Box>
      </ReusableCard>
    </Box>
  );
};

export default WeatherSection;
