import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useMediaQuery,
  useTheme,
  makeStyles,
  Container,
} from "@material-ui/core";
import MenuIcon from "@material-ui/icons/Menu";
import CloseIcon from "@material-ui/icons/Close";
import HomeIcon from "@material-ui/icons/HomeOutlined";
import DashboardIcon from "@material-ui/icons/DashboardOutlined";
import CameraAltIcon from "@material-ui/icons/CameraAltOutlined";
import ChatIcon from "@material-ui/icons/ChatOutlined";
import EcoIcon from "@material-ui/icons/EcoOutlined";
import CropFreeIcon from "@material-ui/icons/CropFree";
import MenuBookIcon from "@material-ui/icons/MenuBookOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import LanguageSelector from "../common/LanguageSelector";
import kisanLogo from "../../assets/images/kisan_logo.jpg";

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "dashboard", label: "Dashboard", icon: DashboardIcon },
  { id: "disease-detection", label: "Disease Detection", icon: CameraAltIcon, badge: "AI" },
  { id: "treatment-guidance", label: "Farming Guidance", icon: MenuBookIcon },
  { id: "ai-assistant", label: "AI Assistant", icon: ChatIcon },
  { id: "my-farm", label: "My Farm", icon: EcoIcon },
];

const useStyles = makeStyles((theme) => ({
  appBar: {
    backgroundColor: "rgba(255, 255, 255, 0.94)",
    backdropFilter: "blur(12px)",
    boxShadow: shadows.card,
    borderBottom: `1px solid ${colors.border.subtle}`,
    color: colors.text.primary,
    position: "sticky",
    top: 0,
    zIndex: 1100,
  },
  toolbar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0",
    minHeight: "74px",
  },
  brandContainer: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    cursor: "pointer",
    gap: "12px",
  },
  logo: {
    width: "44px",
    height: "44px",
    borderRadius: borderRadius.sm,
    objectFit: "cover",
    border: `1.5px solid ${colors.secondary.light}`,
    boxShadow: shadows.subtle,
  },
  brandTextWrapper: {
    display: "flex",
    flexDirection: "column",
  },
  brandTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.4rem",
    letterSpacing: "-0.02em",
    color: colors.primary.darkest,
    lineHeight: 1.1,
    "& span": {
      color: colors.secondary.main,
    },
  },
  brandSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.75rem",
    fontWeight: 600,
    letterSpacing: "0.04em",
    color: colors.text.secondary,
    textTransform: "uppercase",
  },
  navLinksWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
  },
  navLink: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.925rem",
    fontWeight: 600,
    color: colors.text.secondary,
    padding: "8px 16px",
    borderRadius: borderRadius.pill,
    cursor: "pointer",
    transition: "all 0.2s ease",
    textDecoration: "none",
    position: "relative",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    "&:hover": {
      color: colors.primary.darkest,
      backgroundColor: colors.secondary.surface,
    },
  },
  activeNavLink: {
    color: `${colors.primary.darkest} !important`,
    backgroundColor: `${colors.secondary.surface} !important`,
    fontWeight: 700,
    border: `1px solid ${colors.secondary.light}`,
  },
  navBadge: {
    backgroundColor: colors.secondary.main,
    color: "#ffffff",
    fontSize: "0.6875rem",
    fontWeight: 700,
    padding: "1px 6px",
    borderRadius: borderRadius.pill,
  },
  actionsWrapper: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  ctaButton: {
    display: "inline-flex",
    [theme.breakpoints.down("xs")]: {
      display: "none",
    },
  },
  menuButton: {
    color: colors.primary.darkest,
    padding: "8px",
    [theme.breakpoints.up("lg")]: {
      display: "none",
    },
  },
  // Mobile Drawer
  drawerPaper: {
    width: "280px",
    backgroundColor: colors.background.default,
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
    paddingBottom: "12px",
    borderBottom: `1px solid ${colors.border.light}`,
  },
  drawerItem: {
    borderRadius: borderRadius.md,
    marginBottom: "8px",
    color: colors.text.primary,
    "&:hover": {
      backgroundColor: colors.secondary.surface,
    },
  },
  drawerItemActive: {
    backgroundColor: `${colors.secondary.surface} !important`,
    color: `${colors.primary.darkest} !important`,
    fontWeight: 700,
  },
}));

export const Navbar = ({ activeTab = "disease-detection", onTabChange }) => {
  const classes = useStyles();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleTabClick = (tabId) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
    setDrawerOpen(false);
  };

  return (
    <AppBar position="sticky" className={classes.appBar} elevation={0}>
      <Container maxWidth="xl">
        <Toolbar className={classes.toolbar} disableGutters>
          {/* Brand Logo & Title */}
          <Box className={classes.brandContainer} onClick={() => handleTabClick("home")}>
            <img src={kisanLogo} alt="KisanAI Logo" className={classes.logo} />
            <Box className={classes.brandTextWrapper}>
              <Typography className={classes.brandTitle}>
                Kisan<span>AI</span>
              </Typography>
              <Typography className={classes.brandSubtitle}>Smart Farming Assistant</Typography>
            </Box>
          </Box>

          {/* Desktop Navigation Links */}
          <Box className={classes.navLinksWrapper}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <Box
                  key={item.id}
                  className={`${classes.navLink} ${isActive ? classes.activeNavLink : ""}`}
                  onClick={() => handleTabClick(item.id)}
                >
                  <span>{item.label}</span>
                  {item.badge && <span className={classes.navBadge}>{item.badge}</span>}
                </Box>
              );
            })}
          </Box>

          {/* Actions: Language Selector & Scan CTA */}
          <Box className={classes.actionsWrapper}>
            <LanguageSelector />
            <PrimaryButton
              startIcon={<CropFreeIcon />}
              onClick={() => handleTabClick("disease-detection")}
              className={classes.ctaButton}
            >
              Scan Your Crop
            </PrimaryButton>

            {/* Mobile Hamburger Menu Button */}
            {isMobile && (
              <IconButton
                edge="end"
                className={classes.menuButton}
                onClick={() => setDrawerOpen(true)}
                aria-label="open navigation menu"
              >
                <MenuIcon />
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        classes={{ paper: classes.drawerPaper }}
      >
        <Box>
          <Box className={classes.drawerHeader}>
            <Box display="flex" alignItems="center" gap="10px">
              <img src={kisanLogo} alt="KisanAI" style={{ width: 36, height: 36, borderRadius: 8 }} />
              <Typography className={classes.brandTitle} style={{ fontSize: "1.2rem" }}>
                Kisan<span>AI</span>
              </Typography>
            </Box>
            <IconButton onClick={() => setDrawerOpen(false)} size="small">
              <CloseIcon />
            </IconButton>
          </Box>

          <List>
            {NAV_ITEMS.map((item) => {
              const IconComponent = item.icon;
              const isActive = activeTab === item.id;
              return (
                <ListItem
                  button
                  key={item.id}
                  className={`${classes.drawerItem} ${isActive ? classes.drawerItemActive : ""}`}
                  onClick={() => handleTabClick(item.id)}
                >
                  <ListItemIcon style={{ minWidth: 38, color: isActive ? colors.primary.main : colors.text.muted }}>
                    <IconComponent />
                  </ListItemIcon>
                  <ListItemText
                    primary={item.label}
                    primaryTypographyProps={{
                      style: { fontWeight: isActive ? 700 : 500, fontSize: "0.95rem" },
                    }}
                  />
                  {item.badge && <span className={classes.navBadge}>{item.badge}</span>}
                </ListItem>
              );
            })}
          </List>
        </Box>

        <Box pt={2}>
          <PrimaryButton
            fullWidth
            startIcon={<CropFreeIcon />}
            onClick={() => handleTabClick("disease-detection")}
          >
            Scan Your Crop
          </PrimaryButton>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Navbar;
