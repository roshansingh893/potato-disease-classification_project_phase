import React from "react";
import { Box, Typography, makeStyles } from "@material-ui/core";
import WbSunnyOutlinedIcon from "@material-ui/icons/WbSunnyOutlined";
import SpaIcon from "@material-ui/icons/Spa";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import LanguageSelector from "../common/LanguageSelector";

const useStyles = makeStyles((theme) => ({
  headerRoot: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "32px 36px",
    marginBottom: "32px",
    border: `1px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "24px",
    position: "relative",
    overflow: "hidden",
    backgroundImage: `radial-gradient(circle at 100% 0%, rgba(82, 183, 136, 0.08) 0%, transparent 60%)`,
    [theme.breakpoints.down("xs")]: {
      padding: "24px 20px",
    },
  },
  greetingBlock: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    maxWidth: "680px",
  },
  greetingBadgeRow: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexWrap: "wrap",
  },
  seasonBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.06em",
    padding: "4px 12px",
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
  },
  dateText: {
    fontSize: "0.85rem",
    color: colors.text.muted,
    fontWeight: 500,
  },
  heading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.3rem",
    color: colors.primary.darkest,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.75rem",
    },
    "& span": {
      color: colors.primary.main,
    },
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    color: colors.text.secondary,
    lineHeight: 1.5,
  },
  actionsBlock: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    flexShrink: 0,
  },
}));

export const DashboardHeader = () => {
  const classes = useStyles();

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  return (
    <Box className={classes.headerRoot}>
      <Box className={classes.greetingBlock}>
        <Box className={classes.greetingBadgeRow}>
          <Box className={classes.seasonBadge}>
            <SpaIcon style={{ fontSize: 16 }} />
            <span>Potato Field Monitoring Active</span>
          </Box>
          <Typography className={classes.dateText}>
            <WbSunnyOutlinedIcon style={{ fontSize: 16, verticalAlign: "text-bottom", marginRight: 4, color: colors.accent.amber }} />
            {formattedDate}
          </Typography>
        </Box>

        <Typography variant="h1" className={classes.heading}>
          Namaste, <span>Welcome to KisanAI</span>
        </Typography>

        <Typography className={classes.subtitle}>
          Your farm health at a glance. Let's take care of your crops.
        </Typography>
      </Box>

      <Box className={classes.actionsBlock}>
        <LanguageSelector />
      </Box>
    </Box>
  );
};

export default DashboardHeader;
