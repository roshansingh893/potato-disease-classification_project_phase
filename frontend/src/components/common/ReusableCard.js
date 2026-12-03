import React from "react";
import { Paper, Box, Typography, makeStyles } from "@material-ui/core";
import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  cardRoot: {
    backgroundColor: colors.background.surface,
    borderRadius: (props) => (props.rounded === "xl" ? borderRadius.xl : props.rounded === "sm" ? borderRadius.sm : borderRadius.lg),
    border: `1px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    padding: (props) => (props.padding === "none" ? "0" : props.padding === "small" ? "16px" : props.padding === "large" ? "36px" : "24px"),
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    position: "relative",
    overflow: "hidden",
    "&:hover": {
      boxShadow: (props) => (props.hoverable ? shadows.hover : shadows.card),
      transform: (props) => (props.hoverable ? "translateY(-3px)" : "none"),
    },
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "16px",
    gap: "12px",
  },
  titleGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.25rem",
    color: colors.primary.darkest,
    lineHeight: 1.3,
  },
  cardSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.875rem",
    color: colors.text.secondary,
  },
  cardBadge: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.dark,
    fontSize: "0.75rem",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: borderRadius.pill,
    display: "inline-flex",
    alignItems: "center",
    letterSpacing: "0.02em",
    border: `1px solid ${colors.secondary.light}`,
  },
}));

export const ReusableCard = ({
  title,
  subtitle,
  badge,
  action,
  children,
  hoverable = false,
  padding = "medium",
  rounded = "lg",
  className = "",
  style = {},
  ...props
}) => {
  const classes = useStyles({ hoverable, padding, rounded });

  return (
    <Paper elevation={0} className={`${classes.cardRoot} ${className}`} style={style} {...props}>
      {(title || subtitle || badge || action) && (
        <Box className={classes.cardHeader}>
          <Box className={classes.titleGroup}>
            {badge && <Box className={classes.cardBadge}>{badge}</Box>}
            {title && <Typography className={classes.cardTitle}>{title}</Typography>}
            {subtitle && <Typography className={classes.cardSubtitle}>{subtitle}</Typography>}
          </Box>
          {action && <Box>{action}</Box>}
        </Box>
      )}
      {children}
    </Paper>
  );
};

export default ReusableCard;
