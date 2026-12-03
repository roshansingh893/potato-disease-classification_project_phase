import React from "react";
import { Box, Typography, makeStyles } from "@material-ui/core";
import { colors, borderRadius, typography } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  headingContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: (props) => (props.align === "center" ? "center" : "flex-start"),
    textAlign: (props) => (props.align === "center" ? "center" : "left"),
    marginBottom: (props) => (props.spacing === "large" ? "48px" : props.spacing === "small" ? "18px" : "32px"),
    position: "relative",
  },
  badge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8125rem",
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
    marginBottom: "12px",
  },
  title: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: (props) => (props.size === "large" ? "2.5rem" : props.size === "small" ? "1.5rem" : "2rem"),
    color: colors.primary.darkest,
    lineHeight: 1.2,
    marginBottom: "10px",
    [theme.breakpoints.down("xs")]: {
      fontSize: "1.65rem",
    },
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "1.05rem",
    color: colors.text.secondary,
    maxWidth: (props) => (props.align === "center" ? "680px" : "750px"),
    lineHeight: 1.6,
    [theme.breakpoints.down("xs")]: {
      fontSize: "0.95rem",
    },
  },
}));

export const SectionHeading = ({
  badge,
  title,
  subtitle,
  align = "center",
  size = "medium",
  spacing = "medium",
  className = "",
  ...props
}) => {
  const classes = useStyles({ align, size, spacing });

  return (
    <Box className={`${classes.headingContainer} ${className}`} {...props}>
      {badge && <Box className={classes.badge}>{badge}</Box>}
      {title && (
        <Typography variant="h2" className={classes.title}>
          {title}
        </Typography>
      )}
      {subtitle && (
        <Typography variant="body1" className={classes.subtitle}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default SectionHeading;
