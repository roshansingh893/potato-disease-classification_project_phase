import React from "react";
import { Button, makeStyles } from "@material-ui/core";
import { colors, shadows, borderRadius } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  primaryBtn: {
    background: `linear-gradient(135deg, ${colors.primary.dark} 0%, ${colors.primary.main} 100%)`,
    color: "#ffffff",
    borderRadius: borderRadius.pill,
    padding: (props) => (props.size === "large" ? "12px 28px" : props.size === "small" ? "6px 18px" : "9px 24px"),
    fontSize: (props) => (props.size === "large" ? "1rem" : props.size === "small" ? "0.85rem" : "0.925rem"),
    fontWeight: 600,
    letterSpacing: "0.01em",
    boxShadow: "0 4px 14px rgba(27, 67, 50, 0.22)",
    border: "1px solid rgba(255, 255, 255, 0.12)",
    textTransform: "none",
    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "&:hover": {
      background: `linear-gradient(135deg, ${colors.primary.darkest} 0%, ${colors.primary.dark} 100%)`,
      boxShadow: "0 8px 22px rgba(27, 67, 50, 0.32)",
      transform: "translateY(-1.5px)",
    },
    "&:active": {
      transform: "translateY(0)",
      boxShadow: shadows.subtle,
    },
    "&:disabled": {
      background: colors.border.light,
      color: colors.text.muted,
      boxShadow: "none",
    },
  },
}));

export const PrimaryButton = ({
  children,
  size = "medium",
  fullWidth = false,
  startIcon,
  endIcon,
  onClick,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) => {
  const classes = useStyles({ size });

  return (
    <Button
      type={type}
      variant="contained"
      fullWidth={fullWidth}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={onClick}
      disabled={disabled}
      className={`${classes.primaryBtn} ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
};

export default PrimaryButton;
