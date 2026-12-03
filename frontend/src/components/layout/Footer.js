import React from "react";
import { Container, Grid, Typography, Box, makeStyles, Divider } from "@material-ui/core";
import PhoneInTalkIcon from "@material-ui/icons/PhoneInTalk";
import VerifiedUserIcon from "@material-ui/icons/VerifiedUser";
import SpaIcon from "@material-ui/icons/Spa";
import { colors, borderRadius, typography } from "../../theme/designTokens";
import kisanLogo from "../../assets/images/kisan_logo.jpg";

const useStyles = makeStyles((theme) => ({
  footerRoot: {
    backgroundColor: colors.primary.darkest,
    color: "#ffffff",
    paddingTop: "64px",
    paddingBottom: "32px",
    marginTop: "80px",
    borderTop: `4px solid ${colors.secondary.main}`,
    position: "relative",
  },
  brandLogo: {
    width: "48px",
    height: "48px",
    borderRadius: borderRadius.sm,
    border: `1.5px solid ${colors.secondary.main}`,
  },
  brandTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.5rem",
    color: "#ffffff",
    "& span": {
      color: colors.secondary.light,
    },
  },
  brandBio: {
    fontFamily: typography.fontFamily.primary,
    color: "rgba(255, 255, 255, 0.72)",
    fontSize: "0.925rem",
    lineHeight: 1.6,
    marginTop: "12px",
    maxWidth: "340px",
  },
  helplineCard: {
    backgroundColor: "rgba(45, 106, 79, 0.4)",
    border: `1px solid rgba(82, 183, 136, 0.35)`,
    borderRadius: borderRadius.md,
    padding: "16px 20px",
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginTop: "20px",
    backdropFilter: "blur(4px)",
  },
  phoneIconWrapper: {
    backgroundColor: colors.secondary.main,
    color: colors.primary.darkest,
    width: "44px",
    height: "44px",
    borderRadius: borderRadius.circle,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  helplineText: {
    fontSize: "0.8rem",
    color: "rgba(255, 255, 255, 0.8)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    fontWeight: 600,
  },
  helplineNumber: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.2rem",
    color: "#ffffff",
    letterSpacing: "0.02em",
  },
  sectionHeading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.05rem",
    color: "#ffffff",
    marginBottom: "16px",
    position: "relative",
    display: "inline-block",
    "&::after": {
      content: '""',
      position: "absolute",
      left: 0,
      bottom: "-6px",
      width: "28px",
      height: "2px",
      backgroundColor: colors.secondary.main,
      borderRadius: borderRadius.pill,
    },
  },
  footerLinkList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  footerLinkItem: {
    marginBottom: "10px",
  },
  footerLink: {
    color: "rgba(255, 255, 255, 0.72)",
    textDecoration: "none",
    fontSize: "0.9rem",
    transition: "color 0.2s ease",
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
    "&:hover": {
      color: colors.secondary.light,
    },
  },
  divider: {
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    margin: "48px 0 24px 0",
  },
  bottomBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "16px",
    [theme.breakpoints.down("xs")]: {
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
  },
  bottomText: {
    fontSize: "0.85rem",
    color: "rgba(255, 255, 255, 0.6)",
  },
  mottoText: {
    fontSize: "0.875rem",
    color: colors.secondary.light,
    fontWeight: 600,
    display: "inline-flex",
    alignItems: "center",
    gap: "6px",
  },
}));

export const Footer = () => {
  const classes = useStyles();

  return (
    <footer className={classes.footerRoot}>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          {/* Brand Info & Kisan Helpline */}
          <Grid item xs={12} md={4}>
            <Box display="flex" alignItems="center" gap="12px">
              <img src={kisanLogo} alt="KisanAI" className={classes.brandLogo} />
              <Typography className={classes.brandTitle}>
                Kisan<span>AI</span>
              </Typography>
            </Box>
            <Typography className={classes.brandBio}>
              Empowering Indian farmers with state-of-the-art Deep Learning and Explainable AI for instant crop disease diagnosis, yield protection, and precision advisory.
            </Typography>

            <Box className={classes.helplineCard}>
              <Box className={classes.phoneIconWrapper}>
                <PhoneInTalkIcon />
              </Box>
              <Box>
                <Typography className={classes.helplineText}>Kisan Call Center (Toll Free)</Typography>
                <Typography className={classes.helplineNumber}>1800-180-1551</Typography>
              </Box>
            </Box>
          </Grid>

          {/* Crop Protection Links */}
          <Grid item xs={6} sm={4} md={2}>
            <Typography className={classes.sectionHeading}>Potato Care</Typography>
            <ul className={classes.footerLinkList}>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Early Blight Guide</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Late Blight Control</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Healthy Leaf Benchmarks</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Fungicide Advisory</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Irrigation Best Practices</span>
              </li>
            </ul>
          </Grid>

          {/* Technology & Explainable AI */}
          <Grid item xs={6} sm={4} md={3}>
            <Typography className={classes.sectionHeading}>AI Technology</Typography>
            <ul className={classes.footerLinkList}>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Grad-CAM Visual Heatmaps</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>CNN Feature Activation</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Non-black Overlay Transparency</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>FastAPI Low-Latency Engine</span>
              </li>
              <li className={classes.footerLinkItem}>
                <span className={classes.footerLink}>Offline Model Inference</span>
              </li>
            </ul>
          </Grid>

          {/* Indian Agriculture Partners */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography className={classes.sectionHeading}>Initiatives</Typography>
            <Box display="flex" flexDirection="column" gap="12px">
              <Box display="flex" alignItems="center" gap="8px">
                <VerifiedUserIcon style={{ color: colors.secondary.main, fontSize: 20 }} />
                <Typography style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.8)" }}>
                  Aligned with ICAR & Krishi Vigyan Kendra advisories
                </Typography>
              </Box>
              <Box display="flex" alignItems="center" gap="8px">
                <SpaIcon style={{ color: colors.secondary.main, fontSize: 20 }} />
                <Typography style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.8)" }}>
                  Digital Agriculture Mission (AgriStack) compatible
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider className={classes.divider} />

        <Box className={classes.bottomBar}>
          <Typography className={classes.bottomText}>
            © {new Date().getFullYear()} KisanAI. Designed for Indian Farmers. All rights reserved.
          </Typography>
          <Typography className={classes.mottoText}>
            🌾 जय जवान, जय किसान | Smart Farming for a Prosperous India
          </Typography>
        </Box>
      </Container>
    </footer>
  );
};

export default Footer;
