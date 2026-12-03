import React from "react";
import { Button, makeStyles } from "@material-ui/core";
import { colors, borderRadius } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  secondaryBtn: {
    backgroundColor: "transparent",
    color: colors.primary.dark,
    border: `1.5px solid ${colors.secondary.light}`,
    borderRadius: borderRadius.pill,
    padding: (props) => (props.size === "large" ? "11px 26px" : props.size === "small" ? "5px 16px" : "8px 22px"),
    fontSize: (props) => (props.size === "large" ? "0.975rem" : props.size === "small" ? "0.85rem" : "0.925rem"),
    fontWeight: 600,
    textTransform: "none",
    letterSpacing: "0.01em",
    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    "&:hover": {
      backgroundColor: colors.secondary.surface,
      borderColor: colors.primary.main,
      color: colors.primary.darkest,
      transform: "translateY(-1.5px)",
    },
    "&:active": {
      transform: "translateY(0)",
    },
    "&:disabled": {
      borderColor: colors.border.light,
      color: colors.text.muted,
    },
  },
}));

export const SecondaryButton = ({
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
      variant="outlined"
      fullWidth={fullWidth}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={onClick}
      disabled={disabled}
      className={`${classes.secondaryBtn} ${className}`}
      {...props}
    >
      {children}
    </Button>
  );
};

export default SecondaryButton;
