import { createMuiTheme } from "@material-ui/core/styles";
import { colors, typography, borderRadius, shadows } from "./designTokens";

export const theme = createMuiTheme({
  palette: {
    primary: {
      light: colors.primary.light,
      main: colors.primary.main,
      dark: colors.primary.dark,
      contrastText: "#ffffff",
    },
    secondary: {
      light: colors.secondary.light,
      main: colors.secondary.main,
      dark: colors.secondary.dark,
      contrastText: "#ffffff",
    },
    background: {
      default: colors.background.default,
      paper: colors.background.surface,
    },
    text: {
      primary: colors.text.primary,
      secondary: colors.text.secondary,
    },
  },
  typography: {
    fontFamily: typography.fontFamily.primary,
    h1: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.bold,
      color: colors.text.primary,
    },
    h2: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.bold,
      color: colors.text.primary,
    },
    h3: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.bold,
      color: colors.text.primary,
    },
    h4: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.semiBold,
      color: colors.text.primary,
    },
    h5: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.semiBold,
      color: colors.text.primary,
    },
    h6: {
      fontFamily: typography.fontFamily.heading,
      fontWeight: typography.fontWeight.medium,
      color: colors.text.primary,
    },
    button: {
      fontFamily: typography.fontFamily.primary,
      fontWeight: typography.fontWeight.semiBold,
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 16,
  },
  overrides: {
    MuiButton: {
      root: {
        borderRadius: borderRadius.pill,
        padding: "10px 24px",
        fontSize: "0.95rem",
        boxShadow: "none",
        transition: "all 0.25s ease-in-out",
        "&:hover": {
          boxShadow: shadows.subtle,
          transform: "translateY(-1px)",
        },
      },
      containedPrimary: {
        backgroundColor: colors.primary.main,
        "&:hover": {
          backgroundColor: colors.primary.dark,
        },
      },
    },
    MuiPaper: {
      rounded: {
        borderRadius: borderRadius.md,
      },
      elevation1: {
        boxShadow: shadows.card,
      },
      elevation2: {
        boxShadow: shadows.hover,
      },
    },
    MuiCard: {
      root: {
        borderRadius: borderRadius.lg,
        boxShadow: shadows.card,
        border: `1px solid ${colors.border.subtle}`,
      },
    },
  },
});

export default theme;
