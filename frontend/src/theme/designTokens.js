/**
 * KisanAI Design Tokens
 * Premium Agriculture Technology Design System for Indian Farmers
 */

export const colors = {
  // Primary: Deep Forest Greens
  primary: {
    darkest: "#081c15",
    dark: "#1b4332",
    main: "#2d6a4f",
    light: "#40916c",
    lightest: "#d8f3dc",
  },

  // Secondary: Vibrant Leaf Greens & Fresh Sprouts
  secondary: {
    dark: "#40916c",
    main: "#52b788",
    light: "#74c69d",
    surface: "#eaf7f0",
  },

  // Warm Cream & Earth Neutral Palette
  background: {
    default: "#fbf9f5",
    warmCream: "#f6f2e9",
    surface: "#ffffff",
    paper: "#ffffff",
    cardMuted: "#fbfaf7",
  },

  // Natural Earth & Harvest Accents
  accent: {
    amber: "#f4a261",
    saffron: "#e76f51",
    wheat: "#e9c46a",
    clay: "#b07d62",
  },

  // Text Colors
  text: {
    primary: "#1b2820",
    secondary: "#4a5d52",
    muted: "#7c8e84",
    light: "#ffffff",
    inverse: "#fbf9f5",
  },

  // Status & Agricultural Health
  status: {
    healthy: "#2d6a4f",
    warning: "#e76f51",
    critical: "#c1121f",
    info: "#2a9d8f",
  },

  // Borders & Dividers
  border: {
    light: "#e9e5dc",
    subtle: "#f0ece3",
    focus: "#52b788",
  },
};

export const typography = {
  fontFamily: {
    primary: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    heading: "'Outfit', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "'Fira Code', 'Roboto Mono', monospace",
  },
  fontWeight: {
    light: 300,
    regular: 400,
    medium: 500,
    semiBold: 600,
    bold: 700,
    extraBold: 800,
  },
};

export const shadows = {
  none: "none",
  subtle: "0 2px 8px rgba(27, 67, 50, 0.04)",
  card: "0 6px 20px rgba(27, 67, 50, 0.06), 0 1px 4px rgba(0, 0, 0, 0.02)",
  hover: "0 14px 34px rgba(27, 67, 50, 0.10), 0 3px 8px rgba(0, 0, 0, 0.03)",
  elevated: "0 20px 48px rgba(27, 67, 50, 0.12), 0 6px 16px rgba(0, 0, 0, 0.04)",
  glowGreen: "0 0 25px rgba(82, 183, 136, 0.35)",
  glowAmber: "0 0 20px rgba(244, 162, 97, 0.3)",
};

export const borderRadius = {
  xs: "6px",
  sm: "10px",
  md: "16px",
  lg: "20px",
  xl: "28px",
  pill: "9999px",
  circle: "50%",
};

export const spacing = {
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "24px",
  xl: "32px",
  xxl: "48px",
  section: "64px",
};

export const transitions = {
  fast: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
  default: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
  smooth: "all 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
};
