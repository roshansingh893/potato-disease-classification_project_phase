import React, { useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import WarningOutlinedIcon from "@material-ui/icons/WarningOutlined";
import ErrorOutlineOutlinedIcon from "@material-ui/icons/ErrorOutlineOutlined";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import SectionHeading from "../common/SectionHeading";
import ReusableCard from "../common/ReusableCard";
import SecondaryButton from "../common/SecondaryButton";
import PrimaryButton from "../common/PrimaryButton";

import earlyBlightImg from "../../assets/images/early_blight.jpg";
import lateBlightImg from "../../assets/images/late_blight.jpg";
import healthyLeafImg from "../../assets/images/healthy_leaf.jpg";

const useStyles = makeStyles((theme) => ({
  sectionRoot: {
    paddingTop: "56px",
    paddingBottom: "64px",
  },
  diseaseCard: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    border: `1.5px solid ${colors.border.subtle}`,
    overflow: "hidden",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
    "&:hover": {
      transform: "translateY(-6px)",
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
    },
  },
  imageWrapper: {
    height: "220px",
    overflow: "hidden",
    position: "relative",
    backgroundColor: "#f7f9f8",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.4s ease",
    },
    "$diseaseCard:hover & img": {
      transform: "scale(1.05)",
    },
  },
  cardBadge: {
    position: "absolute",
    top: "14px",
    right: "14px",
    padding: "5px 12px",
    borderRadius: borderRadius.pill,
    fontSize: "0.75rem",
    fontWeight: 700,
    letterSpacing: "0.03em",
    display: "flex",
    alignItems: "center",
    gap: "5px",
    boxShadow: shadows.subtle,
  },
  badgeHealthy: {
    backgroundColor: colors.secondary.surface,
    color: colors.status.healthy,
    border: `1px solid ${colors.secondary.light}`,
  },
  badgeWarning: {
    backgroundColor: "#fff4eb",
    color: colors.status.warning,
    border: "1px solid #f9c7ad",
  },
  badgeCritical: {
    backgroundColor: "#fde8e8",
    color: colors.status.critical,
    border: "1px solid #f8b4b4",
  },
  cardContent: {
    padding: "24px 20px",
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    justifyContent: "space-between",
  },
  diseaseName: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.3rem",
    color: colors.primary.darkest,
    marginBottom: "8px",
  },
  pathogenText: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.8rem",
    fontStyle: "italic",
    color: colors.text.muted,
    marginBottom: "12px",
  },
  diseaseDesc: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: "20px",
    flexGrow: 1,
  },
  dialogPaper: {
    borderRadius: borderRadius.lg,
    padding: "16px",
    maxWidth: "600px",
  },
  dialogHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottom: `1px solid ${colors.border.subtle}`,
    paddingBottom: "12px",
  },
  detailRow: {
    marginBottom: "16px",
  },
  detailLabel: {
    fontWeight: 700,
    fontSize: "0.85rem",
    color: colors.primary.main,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    marginBottom: "4px",
  },
  detailText: {
    fontSize: "0.925rem",
    color: colors.text.primary,
    lineHeight: 1.6,
  },
}));

const DISEASES = [
  {
    id: "early_blight",
    name: "Early Blight",
    scientificName: "Alternaria solani (Fungal Pathogen)",
    image: earlyBlightImg,
    badgeText: "Common Fungal Infection",
    badgeType: "warning",
    icon: WarningOutlinedIcon,
    shortDesc:
      "A widespread fungal infection characterized by small brown/black spots that develop concentric 'target board' rings, primarily affecting older leaves first.",
    symptoms:
      "Dark brown to black necrotic spots with characteristic concentric rings. Surrounding leaf tissue often turns chlorotic (yellow) as the fungus produces alternariol toxins.",
    impact:
      "Premature foliage desiccation, reduced tuber bulking size, and 20–40% potential crop loss if leaves senesce before tuber maturation.",
    fieldIdentification:
      "Examine lower canopy leaves during warm, humid mornings following rain or overhead sprinkler irrigation.",
  },
  {
    id: "late_blight",
    name: "Late Blight",
    scientificName: "Phytophthora infestans (Oomycete)",
    image: lateBlightImg,
    badgeText: "Severe Outbreak Threat",
    badgeType: "critical",
    icon: ErrorOutlineOutlinedIcon,
    shortDesc:
      "A fast-moving and destructive oomycete disease producing water-soaked lesions with pale green or white mold borders during cool, humid weather.",
    symptoms:
      "Irregular, rapidly expanding water-soaked lesions that turn dark brown or purplish-black. In humid mornings, delicate white sporulating mold forms on the leaf underside.",
    impact:
      "Extremely rapid field destruction; can defoliate entire potato fields within 7 to 10 days and infect tubers via rain-washed spores, causing storage rot.",
    fieldIdentification:
      "Check leaf tips and margins during foggy, cool periods (10°C–20°C with high relative humidity > 90%).",
  },
  {
    id: "healthy",
    name: "Healthy Potato Leaf",
    scientificName: "Solanum tuberosum (Optimal Foliage)",
    image: healthyLeafImg,
    badgeText: "Ideal Foliage State",
    badgeType: "healthy",
    icon: CheckCircleOutlineIcon,
    shortDesc:
      "Unblemished, vigorous green leaf tissue exhibiting robust chlorophyll density, uniform vein structure, and active photosynthetic capability.",
    symptoms:
      "Consistent vibrant green pigmentation, intact lamina margins, absence of necrotic lesions, chlorosis, or microbial mildew.",
    impact:
      "Maximum solar light interception, optimal starch translocation to underground stolons, and predictable high-grade harvest yield.",
    fieldIdentification:
      "Leaf surface should feel firm, hydrated, and free from fungal spores, insect frass, or discoloration.",
  },
];

export const DiseaseInfoSection = ({ onScanClick }) => {
  const classes = useStyles();
  const [selectedDisease, setSelectedDisease] = useState(null);

  const handleOpenDetails = (disease) => {
    setSelectedDisease(disease);
  };

  const handleCloseDetails = () => {
    setSelectedDisease(null);
  };

  return (
    <section className={classes.sectionRoot}>
      <Container maxWidth="xl">
        <SectionHeading
          badge="Agronomic Knowledge"
          title="Common Potato Foliage Conditions"
          subtitle="Understanding symptoms in the field helps Indian growers act quickly before fungal infections reach unmanageable thresholds."
          align="center"
        />

        <Grid container spacing={4} alignItems="stretch">
          {DISEASES.map((item) => {
            const IconComponent = item.icon;
            const badgeClass =
              item.badgeType === "healthy"
                ? classes.badgeHealthy
                : item.badgeType === "warning"
                ? classes.badgeWarning
                : classes.badgeCritical;

            return (
              <Grid item xs={12} md={4} key={item.id}>
                <ReusableCard padding="none" className={classes.diseaseCard}>
                  <Box className={classes.imageWrapper}>
                    <img src={item.image} alt={item.name} />
                    <Box className={`${classes.cardBadge} ${badgeClass}`}>
                      <IconComponent style={{ fontSize: 16 }} />
                      <span>{item.badgeText}</span>
                    </Box>
                  </Box>

                  <Box className={classes.cardContent}>
                    <Box>
                      <Typography className={classes.diseaseName}>{item.name}</Typography>
                      <Typography className={classes.pathogenText}>{item.scientificName}</Typography>
                      <Typography className={classes.diseaseDesc}>{item.shortDesc}</Typography>
                    </Box>

                    <SecondaryButton
                      fullWidth
                      size="small"
                      onClick={() => handleOpenDetails(item)}
                    >
                      View Details & Symptoms
                    </SecondaryButton>
                  </Box>
                </ReusableCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Disease Detail Dialog */}
      <Dialog
        open={Boolean(selectedDisease)}
        onClose={handleCloseDetails}
        classes={{ paper: classes.dialogPaper }}
        aria-labelledby="disease-detail-dialog"
      >
        {selectedDisease && (
          <>
            <Box className={classes.dialogHeader}>
              <Box>
                <Typography variant="h6" style={{ fontWeight: 800, color: colors.primary.darkest }}>
                  {selectedDisease.name}
                </Typography>
                <Typography variant="caption" style={{ color: colors.text.muted, fontStyle: "italic" }}>
                  {selectedDisease.scientificName}
                </Typography>
              </Box>
              <IconButton onClick={handleCloseDetails} size="small">
                <CloseIcon />
              </IconButton>
            </Box>

            <DialogContent style={{ padding: "20px 0" }}>
              <Box className={classes.detailRow}>
                <Typography className={classes.detailLabel}>Diagnostic Symptoms</Typography>
                <Typography className={classes.detailText}>{selectedDisease.symptoms}</Typography>
              </Box>

              <Box className={classes.detailRow}>
                <Typography className={classes.detailLabel}>Crop & Yield Impact</Typography>
                <Typography className={classes.detailText}>{selectedDisease.impact}</Typography>
              </Box>

              <Box className={classes.detailRow}>
                <Typography className={classes.detailLabel}>Field Scouting Guide</Typography>
                <Typography className={classes.detailText}>{selectedDisease.fieldIdentification}</Typography>
              </Box>
            </DialogContent>

            <DialogActions style={{ padding: 0 }}>
              <SecondaryButton onClick={handleCloseDetails}>
                Close
              </SecondaryButton>
              <PrimaryButton
                onClick={() => {
                  handleCloseDetails();
                  onScanClick();
                }}
              >
                Scan a Leaf Now
              </PrimaryButton>
            </DialogActions>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default DiseaseInfoSection;
