import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Tooltip,
  makeStyles,
} from "@material-ui/core";
import ZoomInIcon from "@material-ui/icons/ZoomIn";
import CloseIcon from "@material-ui/icons/Close";
import InfoOutlinedIcon from "@material-ui/icons/InfoOutlined";
import SpaIcon from "@material-ui/icons/Spa";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  xaiCard: {
    maxWidth: "1140px",
    margin: "0 auto 36px auto",
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "36px 32px",
    boxShadow: shadows.card,
    border: `1.5px solid ${colors.secondary.light}`,
    [theme.breakpoints.down("xs")]: {
      padding: "24px 16px",
    },
  },
  headerBox: {
    textAlign: "center",
    marginBottom: "28px",
  },
  badge: {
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
    padding: "4px 14px",
    borderRadius: borderRadius.pill,
    border: `1px solid ${colors.secondary.light}`,
    marginBottom: "10px",
  },
  title: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.75rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
    letterSpacing: "-0.01em",
  },
  subtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.95rem",
    color: colors.text.secondary,
    maxWidth: "720px",
    margin: "0 auto",
    lineHeight: 1.55,
  },
  imageCard: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "16px",
    border: `1px solid ${colors.border.light}`,
    boxShadow: shadows.subtle,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.25s ease",
    position: "relative",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.main,
    },
  },
  imageWrapper: {
    position: "relative",
    width: "100%",
    height: "260px",
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.md,
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.border.light}`,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    objectFit: "contain",
  },
  zoomBtn: {
    position: "absolute",
    bottom: "10px",
    right: "10px",
    backgroundColor: "rgba(8, 28, 21, 0.8)",
    color: "#ffffff",
    padding: "6px",
    borderRadius: borderRadius.circle,
    "&:hover": {
      backgroundColor: colors.primary.main,
    },
  },
  cardContent: {
    paddingTop: "14px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
  },
  cardLabel: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.05rem",
    color: colors.primary.darkest,
    marginBottom: "4px",
  },
  cardCaption: {
    fontSize: "0.825rem",
    color: colors.text.secondary,
    lineHeight: 1.45,
    flexGrow: 1,
  },
  colorScaleBox: {
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.lg,
    padding: "16px 20px",
    marginTop: "24px",
    border: `1px solid ${colors.border.light}`,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
  },
  scaleGradient: {
    height: "12px",
    borderRadius: borderRadius.pill,
    background: "linear-gradient(to right, #000080, #00ffff, #ffff00, #ff0000)",
    flexGrow: 1,
    minWidth: "160px",
    maxWidth: "320px",
  },
  scaleLabel: {
    fontSize: "0.8rem",
    fontWeight: 700,
    color: colors.text.primary,
  },
  disclaimerBox: {
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    backgroundColor: colors.secondary.surface,
    border: `1px solid ${colors.secondary.light}`,
    borderRadius: borderRadius.md,
    padding: "16px 20px",
    marginTop: "20px",
    color: colors.primary.darkest,
    fontSize: "0.875rem",
    lineHeight: 1.55,
  },
  lightboxDialog: {
    borderRadius: borderRadius.xl,
    maxWidth: "800px",
    width: "100%",
  },
  lightboxImage: {
    width: "100%",
    maxHeight: "560px",
    objectFit: "contain",
    borderRadius: borderRadius.md,
    backgroundColor: "#081c15",
  },
}));

export const GradCamViewer = ({ originalImage, heatmapImage, overlayImage, predictedClass }) => {
  const classes = useStyles();
  const [lightboxData, setLightboxData] = useState(null);

  const visualCards = [
    {
      title: "1. Original Leaf Image",
      caption: "Raw camera photo submitted by the farmer before neural processing.",
      image: originalImage,
      badge: "Input Photo",
    },
    {
      title: "2. Grad-CAM Heatmap",
      caption: "Gradient activations computed at conv2d_5 targeting the predicted class.",
      image: heatmapImage,
      badge: "Activation Intensity",
    },
    {
      title: "3. Grad-CAM Overlay",
      caption: "Heatmap blended directly over leaf tissue to pinpoint diagnostic focus.",
      image: overlayImage,
      badge: "Diagnostic Focus",
    },
  ];

  return (
    <Box className={classes.xaiCard}>
      <Box className={classes.headerBox}>
        <Box className={classes.badge}>
          <SpaIcon style={{ fontSize: 15 }} />
          <span>Explainable AI (XAI)</span>
        </Box>
        <Typography variant="h2" className={classes.title}>
          Why Did KisanAI Make This Prediction?
        </Typography>
        <Typography className={classes.subtitle}>
          Grad-CAM (Gradient-weighted Class Activation Mapping) exposes the internal neural network focus, showing exactly which leaf regions influenced the <strong>{predictedClass}</strong> diagnosis.
        </Typography>
      </Box>

      <Grid container spacing={3} justifyContent="center" alignItems="stretch">
        {visualCards.map((card, idx) => (
          <Grid item xs={12} sm={4} key={idx}>
            <Paper className={classes.imageCard} elevation={0}>
              <Box className={classes.imageWrapper}>
                <img
                  src={card.image}
                  alt={card.title}
                  className={classes.cardImage}
                  onClick={() => setLightboxData(card)}
                  style={{ cursor: "pointer" }}
                />
                <Tooltip title="Click to enlarge" placement="top">
                  <IconButton
                    className={classes.zoomBtn}
                    size="small"
                    onClick={() => setLightboxData(card)}
                    aria-label={`Enlarge ${card.title}`}
                  >
                    <ZoomInIcon style={{ fontSize: 18 }} />
                  </IconButton>
                </Tooltip>
              </Box>

              <Box className={classes.cardContent}>
                <Typography className={classes.cardLabel}>{card.title}</Typography>
                <Typography className={classes.cardCaption}>{card.caption}</Typography>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Color Scale Legend */}
      <Box className={classes.colorScaleBox}>
        <Typography className={classes.scaleLabel}>
          Neural Influence Scale:
        </Typography>
        <Box display="flex" alignItems="center" gap="12px" flexGrow={1} justifyContent="center">
          <Typography variant="caption" style={{ color: colors.text.muted, fontWeight: 700 }}>
            Low / Neutral (Cool Blue)
          </Typography>
          <Box className={classes.scaleGradient} />
          <Typography variant="caption" style={{ color: colors.status.warning, fontWeight: 700 }}>
            High Focus (Warm Red)
          </Typography>
        </Box>
      </Box>

      {/* Agronomist Disclaimer */}
      <Box className={classes.disclaimerBox}>
        <InfoOutlinedIcon style={{ color: colors.primary.main, marginTop: "2px", flexShrink: 0 }} />
        <Box>
          <Typography variant="body2" style={{ fontWeight: 600, marginBottom: "2px" }}>
            Agronomist Guidance & Interpretability Notice:
          </Typography>
          <Typography variant="body2" style={{ color: colors.text.secondary }}>
            Warm colored regions (red, orange, yellow) indicate leaf tissue areas that most strongly influenced the CNN's classification. They represent patterns that matched learned lesion characteristics. These visual highlights indicate neural focus areas rather than conclusive laboratory proof of a biological pathogen. KisanAI predictions are indicative tools and should always be verified against full crop foliage symptoms and field scouting before deciding on treatment.
          </Typography>
        </Box>
      </Box>

      {/* Enlarged Lightbox Modal */}
      <Dialog
        open={Boolean(lightboxData)}
        onClose={() => setLightboxData(null)}
        classes={{ paper: classes.lightboxDialog }}
        aria-labelledby="gradcam-lightbox-title"
      >
        {lightboxData && (
          <>
            <DialogTitle disableTypography style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px" }}>
              <Typography style={{ fontFamily: typography.fontFamily.heading, fontWeight: 700, fontSize: "1.2rem", color: colors.primary.darkest }}>
                {lightboxData.title}
              </Typography>
              <IconButton size="small" onClick={() => setLightboxData(null)}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>
            <DialogContent style={{ padding: "0 20px 20px 20px", textAlign: "center" }}>
              <img
                src={lightboxData.image}
                alt={lightboxData.title}
                className={classes.lightboxImage}
              />
              <Typography variant="body2" style={{ color: colors.text.secondary, marginTop: "12px" }}>
                {lightboxData.caption}
              </Typography>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default GradCamViewer;

