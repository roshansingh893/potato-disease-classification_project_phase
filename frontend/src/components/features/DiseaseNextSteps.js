import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import MenuBookOutlinedIcon from "@material-ui/icons/MenuBookOutlined";
import EcoOutlinedIcon from "@material-ui/icons/EcoOutlined";
import ChatOutlinedIcon from "@material-ui/icons/ChatOutlined";
import CloseIcon from "@material-ui/icons/Close";
import ArrowForwardIcon from "@material-ui/icons/ArrowForward";

import { colors, borderRadius, typography, shadows } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

const useStyles = makeStyles((theme) => ({
  container: {
    maxWidth: "1140px",
    margin: "0 auto 36px auto",
  },
  sectionHeading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.45rem",
    color: colors.primary.darkest,
    marginBottom: "20px",
  },
  stepCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "26px 22px",
    border: `1.5px solid ${colors.border.subtle}`,
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    transition: "all 0.25s ease",
    "&:hover": {
      transform: "translateY(-4px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
    },
  },
  iconBox: {
    width: "48px",
    height: "48px",
    borderRadius: borderRadius.md,
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "14px",
    border: `1px solid ${colors.secondary.light}`,
  },
  cardTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.2rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  cardDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.875rem",
    color: colors.text.secondary,
    lineHeight: 1.55,
    marginBottom: "20px",
    flexGrow: 1,
  },
  dialogPaper: {
    borderRadius: borderRadius.xl,
    padding: "8px",
    maxWidth: "600px",
  },
}));

export const DiseaseNextSteps = ({ predictedClass = "Healthy", onNavigateTab }) => {
  const classes = useStyles();
  const [guideOpen, setGuideOpen] = useState(false);

  const getDiseaseInfo = () => {
    switch (predictedClass) {
      case "Early Blight":
        return {
          title: "Early Blight (Alternaria solani)",
          pathogen: "Fungal pathogen common in warm, humid potato seasons",
          symptoms: "Dark brown to black necrotic spots with characteristic concentric 'target board' rings on mature lower leaves.",
          culturalControl: [
            "Maintain wide row spacing (60 cm) to encourage foliage airflow and rapid morning drying.",
            "Practice minimum 2 to 3-year crop rotation avoiding solanaceous crops like tomato and brinjal.",
            "Use drip or furrow irrigation rather than overhead sprinklers to prevent leaf moisture persistence.",
            "Collect and compost or burn infected crop debris after harvest to reduce overwintering spore loads.",
          ],
        };
      case "Late Blight":
        return {
          title: "Late Blight (Phytophthora infestans)",
          pathogen: "Aggressive oomycete water-mold causing devastating foliage and tuber rot",
          symptoms: "Water-soaked irregular pale-green lesions rapidly turning purplish-brown/black, often with faint white fungal mildew on leaf undersides in high humidity.",
          culturalControl: [
            "Plant CPRI-certified blight-resistant varieties (such as Kufri Jyoti or Kufri Pukhraj).",
            "Scout shaded field pockets following 10+ hours of continuous dew or rainfall at 15°C–20°C.",
            "Build high soil ridges around tubers to shield developing potatoes from spore runoff wash.",
            "Destroy cull tuber piles before planting season to eliminate primary inoculum reservoirs.",
          ],
        };
      default:
        return {
          title: "Healthy Potato Foliage",
          pathogen: "Optimal plant physiology — No active blight detected",
          symptoms: "Uniform chlorophyll distribution, vigorous canopy growth, and absence of necrotic lesion patches.",
          culturalControl: [
            "Continue bi-weekly field scouting during peak vegetative and tuber-bulking growth stages.",
            "Ensure balanced nitrogen and potassium fertilization to support disease tolerance.",
            "Monitor soil drainage to avoid waterlogging during tuber initiation.",
          ],
        };
    }
  };

  const diseaseData = getDiseaseInfo();

  return (
    <Box className={classes.container}>
      <Typography variant="h5" className={classes.sectionHeading}>
        Recommended Next Steps for Your Crop
      </Typography>

      <Grid container spacing={3} alignItems="stretch">
        {/* Step 1: Understand This Disease */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.stepCard}>
            <Box>
              <Box className={classes.iconBox}>
                <MenuBookOutlinedIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Understand This Disease
              </Typography>
              <Typography className={classes.cardDesc}>
                Review symptom progression, transmission vectors, and field scouting criteria for <strong>{predictedClass}</strong>.
              </Typography>
            </Box>
            <SecondaryButton
              fullWidth
              startIcon={<MenuBookOutlinedIcon />}
              onClick={() => setGuideOpen(true)}
            >
              Read Agronomy Guide
            </SecondaryButton>
          </ReusableCard>
        </Grid>

        {/* Step 2: Get Farming Guidance */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.stepCard}>
            <Box>
              <Box className={classes.iconBox} style={{ color: colors.status.healthy }}>
                <EcoOutlinedIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Get Farming Guidance
              </Typography>
              <Typography className={classes.cardDesc}>
                Access crop rotation protocols, certified seed recommendations, and ridge irrigation guidelines on your Farmer Dashboard.
              </Typography>
            </Box>
            <SecondaryButton
              fullWidth
              startIcon={<ArrowForwardIcon />}
              onClick={() => onNavigateTab && onNavigateTab("treatment-guidance", predictedClass)}
            >
              View Treatment & Guidance
            </SecondaryButton>
          </ReusableCard>
        </Grid>

        {/* Step 3: Ask KisanAI */}
        <Grid item xs={12} md={4}>
          <ReusableCard padding="none" className={classes.stepCard}>
            <Box>
              <Box className={classes.iconBox} style={{ color: colors.accent.amber }}>
                <ChatOutlinedIcon style={{ fontSize: 26 }} />
              </Box>
              <Typography className={classes.cardTitle}>
                Ask KisanAI
              </Typography>
              <Typography className={classes.cardDesc}>
                Have specific questions about blight signs or weather risks? Prepare your field inquiries for the conversational assistant.
              </Typography>
            </Box>
            <PrimaryButton
              fullWidth
              startIcon={<ChatOutlinedIcon />}
              onClick={() => onNavigateTab && onNavigateTab("ai-assistant")}
            >
              Consult KisanAI
            </PrimaryButton>
          </ReusableCard>
        </Grid>
      </Grid>

      {/* Disease Educational Dialog Modal */}
      <Dialog
        open={guideOpen}
        onClose={() => setGuideOpen(false)}
        classes={{ paper: classes.dialogPaper }}
        aria-labelledby="disease-guide-title"
      >
        <DialogTitle disableTypography style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px" }}>
          <Typography style={{ fontFamily: typography.fontFamily.heading, fontWeight: 700, fontSize: "1.25rem", color: colors.primary.darkest }}>
            {diseaseData.title}
          </Typography>
          <IconButton size="small" onClick={() => setGuideOpen(false)}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent style={{ padding: "8px 20px 20px 20px" }}>
          <Typography variant="body2" style={{ fontWeight: 600, color: colors.text.secondary, marginBottom: 8 }}>
            Classification: {diseaseData.pathogen}
          </Typography>
          <Typography variant="body2" style={{ color: colors.text.primary, marginBottom: 16 }}>
            <strong>Visual Symptoms:</strong> {diseaseData.symptoms}
          </Typography>

          <Typography variant="subtitle2" style={{ fontWeight: 700, color: colors.primary.darkest, marginBottom: 8 }}>
            Agronomic & Cultural Practices:
          </Typography>
          <ul style={{ paddingLeft: "20px", margin: 0 }}>
            {diseaseData.culturalControl.map((item, idx) => (
              <li key={idx} style={{ marginBottom: "6px", fontSize: "0.85rem", color: colors.text.secondary }}>
                {item}
              </li>
            ))}
          </ul>
        </DialogContent>

        <DialogActions style={{ padding: "12px 20px", justifyContent: "space-between" }}>
          <SecondaryButton size="small" onClick={() => setGuideOpen(false)}>
            Close
          </SecondaryButton>
          <PrimaryButton
            size="small"
            endIcon={<ArrowForwardIcon />}
            onClick={() => {
              setGuideOpen(false);
              if (onNavigateTab) onNavigateTab("treatment-guidance", predictedClass);
            }}
          >
            Full Treatment Guide
          </PrimaryButton>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DiseaseNextSteps;

