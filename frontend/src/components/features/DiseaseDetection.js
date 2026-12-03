import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import CloudUploadOutlinedIcon from "@material-ui/icons/CloudUploadOutlined";
import PhotoCameraOutlinedIcon from "@material-ui/icons/PhotoCameraOutlined";
import FolderOpenOutlinedIcon from "@material-ui/icons/FolderOpenOutlined";
import DeleteOutlineIcon from "@material-ui/icons/DeleteOutline";
import RefreshIcon from "@material-ui/icons/Refresh";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import WarningIcon from "@material-ui/icons/Warning";
import ErrorIcon from "@material-ui/icons/Error";
import ErrorOutlineIcon from "@material-ui/icons/ErrorOutline";
import CropFreeIcon from "@material-ui/icons/CropFree";
import ScheduleIcon from "@material-ui/icons/Schedule";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import SectionHeading from "../common/SectionHeading";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";
import CameraCaptureModal from "./CameraCaptureModal";
import DiagnosticPipeline from "./DiagnosticPipeline";
import ProbabilityComparisonBars from "./ProbabilityComparisonBars";
import GradCamViewer from "./GradCamViewer";
import TechnicalDetailsAccordion from "./TechnicalDetailsAccordion";
import DiseaseNextSteps from "./DiseaseNextSteps";

const axios = require("axios").default;

const useStyles = makeStyles((theme) => ({
  pageContainer: {
    paddingTop: "32px",
    paddingBottom: "64px",
  },
  uploadCard: {
    maxWidth: "880px",
    margin: "0 auto 36px auto",
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    boxShadow: shadows.card,
    border: `1.5px solid ${colors.border.subtle}`,
    overflow: "hidden",
  },
  dropzoneArea: {
    padding: "48px 24px",
    textAlign: "center",
    cursor: "pointer",
    transition: "all 0.25s ease",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background.default,
    border: `2px dashed ${colors.border.light}`,
    borderRadius: borderRadius.lg,
    margin: "24px",
    "&:hover": {
      borderColor: colors.secondary.main,
      backgroundColor: colors.secondary.surface,
    },
  },
  dropzoneActive: {
    borderColor: colors.secondary.main,
    backgroundColor: colors.secondary.surface,
    transform: "scale(1.01)",
  },
  uploadIconCircle: {
    width: "72px",
    height: "72px",
    borderRadius: borderRadius.circle,
    backgroundColor: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "16px",
    color: colors.primary.main,
    boxShadow: shadows.subtle,
    border: `1px solid ${colors.secondary.light}`,
  },
  dropTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.25rem",
    color: colors.primary.darkest,
    marginBottom: "6px",
  },
  dropSubtitle: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    marginBottom: "20px",
    maxWidth: "460px",
  },
  actionsRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  // Preview Card Styles
  previewContainer: {
    padding: "24px",
  },
  previewMediaBox: {
    width: "100%",
    maxHeight: "380px",
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    backgroundColor: "#081c15",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: `1px solid ${colors.border.light}`,
  },
  previewImage: {
    width: "100%",
    maxHeight: "380px",
    objectFit: "contain",
  },
  metaBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "12px",
    marginTop: "16px",
    padding: "12px 18px",
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.md,
    border: `1px solid ${colors.border.light}`,
  },
  metaText: {
    fontSize: "0.85rem",
    color: colors.text.primary,
    fontWeight: 600,
  },
  formatBadge: {
    backgroundColor: colors.secondary.surface,
    color: colors.primary.main,
    padding: "3px 10px",
    borderRadius: borderRadius.pill,
    fontSize: "0.75rem",
    fontWeight: 700,
    textTransform: "uppercase",
    border: `1px solid ${colors.secondary.light}`,
  },
  previewActionRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "14px",
    marginTop: "20px",
  },
  analyzeButton: {
    minHeight: "48px",
    fontSize: "1rem",
    fontWeight: 700,
  },
  errorBanner: {
    margin: "16px 24px 0 24px",
    padding: "14px 18px",
    backgroundColor: "#fde8e8",
    border: "1px solid #f8b4b4",
    borderRadius: borderRadius.md,
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: colors.status.critical,
  },
  // Results Section
  resultsCard: {
    maxWidth: "1140px",
    margin: "0 auto 36px auto",
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "36px 32px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
    [theme.breakpoints.down("xs")]: {
      padding: "24px 16px",
    },
  },
  resultHeaderRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "14px",
    paddingBottom: "20px",
    borderBottom: `1px solid ${colors.border.subtle}`,
    marginBottom: "24px",
  },
  statusBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    padding: "8px 18px",
    borderRadius: borderRadius.pill,
    fontSize: "0.95rem",
    fontWeight: 800,
    letterSpacing: "0.02em",
  },
  badgeHealthy: {
    backgroundColor: colors.secondary.surface,
    color: colors.status.healthy,
    border: `1.5px solid ${colors.secondary.main}`,
  },
  badgeEarlyBlight: {
    backgroundColor: "#fff3eb",
    color: colors.accent.saffron,
    border: `1.5px solid #f4a261`,
  },
  badgeLateBlight: {
    backgroundColor: "#fde8e8",
    color: colors.status.critical,
    border: "1.5px solid #f8b4b4",
  },
  confidenceBox: {
    display: "flex",
    alignItems: "baseline",
    gap: "8px",
  },
  confidenceBig: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "2.4rem",
    color: colors.primary.darkest,
    lineHeight: 1,
  },
  confidenceLabel: {
    fontSize: "0.9rem",
    fontWeight: 700,
    color: colors.text.muted,
    textTransform: "uppercase",
  },
  timestampText: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "0.85rem",
    color: colors.text.muted,
  },
  conditionSummaryCard: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    padding: "20px 24px",
    border: `1px solid ${colors.border.light}`,
    marginTop: "20px",
  },
  summaryTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.05rem",
    color: colors.primary.darkest,
    marginBottom: "6px",
  },
  summaryBody: {
    fontFamily: typography.fontFamily.primary,
    fontSize: "0.9rem",
    color: colors.text.secondary,
    lineHeight: 1.6,
  },
}));

export const DiseaseDetection = ({ onPredictionComplete, onNavigateTab }) => {
  const classes = useStyles();
  const fileInputRef = useRef(null);

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [pipelineStatus, setPipelineStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [data, setData] = useState(null);
  const [fileMeta, setFileMeta] = useState({ name: "", sizeStr: "", format: "" });
  const [scanTimestamp, setScanTimestamp] = useState("");

  const formatFileSize = (bytes) => {
    if (!bytes || bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  const validateAndSetFile = (file) => {
    setErrorMsg("");
    if (!file) return;

    // 1. File Format Validation
    const validExtensions = ["jpg", "jpeg", "png", "webp"];
    const fileExt = file.name ? file.name.split(".").pop().toLowerCase() : "";
    const isMimeImage = file.type ? file.type.startsWith("image/") : false;

    if (!isMimeImage && !validExtensions.includes(fileExt)) {
      setErrorMsg("Unsupported file format. Please upload a potato leaf image in JPEG, PNG, or WEBP format.");
      return;
    }

    // 2. File Size Validation (Max 10 MB)
    const maxSizeBytes = 10 * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setErrorMsg(`File size exceeds the 10 MB limit (selected: ${sizeMb} MB). Please choose a smaller leaf image.`);
      return;
    }

    if (file.size === 0) {
      setErrorMsg("The selected file is empty. Please choose a valid image file.");
      return;
    }

    setSelectedFile(file);
    setData(null);
    setPipelineStatus("idle");

    setFileMeta({
      name: file.name || "camera_capture.jpg",
      sizeStr: formatFileSize(file.size),
      format: (fileExt || "jpg").toUpperCase(),
    });

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    if (preview) {
      URL.revokeObjectURL(preview);
      setPreview(null);
    }
    setData(null);
    setErrorMsg("");
    setPipelineStatus("idle");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile) {
      setErrorMsg("Please select or capture a potato leaf image before analyzing.");
      return;
    }

    setErrorMsg("");
    setIsLoading(true);
    setPipelineStatus("analyzing");

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const rawApiUrl = process.env.REACT_APP_API_URL || "http://127.0.0.1:8000/predict";
      const predictUrl = rawApiUrl.endsWith("/predict") ? rawApiUrl : `${rawApiUrl.replace(/\/+$/, "")}/predict`;

      const res = await axios({
        method: "post",
        url: predictUrl,
        data: formData,
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (res.status === 200 && res.data) {
        setData(res.data);
        setPipelineStatus("completed");

        const formattedTime = new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "numeric",
          hour12: true,
        }).format(new Date());
        setScanTimestamp(formattedTime);

        // Notify dashboard scan history through preserved callback
        if (typeof onPredictionComplete === "function") {
          const predClass = res.data.class || res.data.prediction;
          const previewUrl =
            (res.data.explanation && (res.data.explanation.original || res.data.explanation.overlay)) ||
            preview;

          onPredictionComplete({
            id: Date.now(),
            prediction: predClass,
            confidence: res.data.confidence,
            imagePreview: previewUrl,
            explanation: res.data.explanation,
            probabilities: res.data.probabilities,
            metrics: res.data.metrics,
            timestamp: formattedTime,
          });
        }
      } else {
        throw new Error("Unexpected server response format");
      }
    } catch (err) {
      console.error("Diagnosis error:", err);
      setPipelineStatus("error");

      if (err.response && err.response.data && err.response.data.detail) {
        setErrorMsg(err.response.data.detail);
      } else if (err.code === "ECONNABORTED" || !err.response) {
        setErrorMsg("Failed to connect to classification service. Please ensure the FastAPI backend is running on http://127.0.0.1:8000.");
      } else {
        setErrorMsg("An unexpected error occurred during crop diagnosis. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const predictedClass = data ? data.class || data.prediction : "";
  const confidenceScore = data ? (parseFloat(data.confidence) * 100).toFixed(1) : "0.0";
  const isHealthy = predictedClass === "Healthy";
  const isEarlyBlight = predictedClass === "Early Blight";
  const isLateBlight = predictedClass === "Late Blight";

  const getConditionExplanation = () => {
    if (isHealthy) {
      return {
        title: "Vigorous & Disease-Free Foliage",
        desc: "The convolutional neural network identified healthy, uniform chlorophyll pigmentation across the leaf surface. No symptomatic necrotic spots or mycelial blight lesions were detected.",
      };
    }
    if (isEarlyBlight) {
      return {
        title: "Early Blight Infection (Alternaria solani)",
        desc: "Detected characteristic brown-to-black necrotic lesions showing concentric ring patterns (target-spot appearance). Early Blight typically starts on older foliage and reduces photosynthetic capacity.",
      };
    }
    if (isLateBlight) {
      return {
        title: "Late Blight Infection (Phytophthora infestans)",
        desc: "Identified rapid water-soaked, irregular dark purplish lesions. Late Blight is an aggressive pathogen capable of spreading across entire field zones during prolonged cool, moist periods.",
      };
    }
    return { title: "", desc: "" };
  };

  const explanationInfo = getConditionExplanation();

  return (
    <Box className={classes.pageContainer}>
      <Container maxWidth="xl">
        <SectionHeading
          badge="AI Visual Diagnostics"
          title="Potato Disease Detection & Explainable AI"
          subtitle="Upload or capture a photo of a potato leaf. Our CNN model identifies Early Blight, Late Blight, or Healthy crops, accompanied by transparent Grad-CAM activation heatmaps."
        />

        {/* Hidden native file input */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/jpeg,image/png,image/webp,image/jpg"
          style={{ display: "none" }}
          onChange={handleFileInputChange}
        />

        {/* Camera Capture Modal */}
        <CameraCaptureModal
          open={cameraOpen}
          onClose={() => setCameraOpen(false)}
          onCapture={(capturedFile) => validateAndSetFile(capturedFile)}
        />

        {/* Visual AI Backend Pipeline */}
        <DiagnosticPipeline
          status={pipelineStatus}
          metrics={data ? data.metrics : null}
        />

        {/* Error Banner */}
        {errorMsg && (
          <Box className={classes.errorBanner}>
            <ErrorOutlineIcon style={{ fontSize: 24, flexShrink: 0 }} />
            <Typography variant="body2" style={{ fontWeight: 600 }}>
              {errorMsg}
            </Typography>
          </Box>
        )}

        {/* Phase 2: Upload Interface Card */}
        <Box className={classes.uploadCard}>
          {!selectedFile ? (
            /* Dropzone Mode */
            <Box
              className={`${classes.dropzoneArea} ${isDragging ? classes.dropzoneActive : ""}`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
            >
              <Box className={classes.uploadIconCircle}>
                <CloudUploadOutlinedIcon style={{ fontSize: 36 }} />
              </Box>

              <Typography className={classes.dropTitle}>
                Drag & Drop a Potato Leaf Image Here
              </Typography>
              <Typography className={classes.dropSubtitle}>
                Take a close-up photo of the affected leaf showing lesions or foliage surfaces clearly.
              </Typography>

              <Box className={classes.actionsRow} onClick={(e) => e.stopPropagation()}>
                <PrimaryButton
                  startIcon={<FolderOpenOutlinedIcon />}
                  onClick={() => fileInputRef.current && fileInputRef.current.click()}
                >
                  Browse Files
                </PrimaryButton>

                <SecondaryButton
                  startIcon={<PhotoCameraOutlinedIcon />}
                  onClick={() => setCameraOpen(true)}
                >
                  Capture with Camera
                </SecondaryButton>
              </Box>

              <Typography variant="caption" style={{ color: colors.text.muted, marginTop: 18 }}>
                Supported formats: JPEG, PNG, WEBP • Max file size: 10 MB
              </Typography>
            </Box>
          ) : (
            /* Pre-Analysis Image Preview Mode */
            <Box className={classes.previewContainer}>
              <Box className={classes.previewMediaBox}>
                <img src={preview} alt="Selected Potato Leaf" className={classes.previewImage} />
              </Box>

              <Box className={classes.metaBar}>
                <Box>
                  <Typography className={classes.metaText}>{fileMeta.name}</Typography>
                  <Typography variant="caption" style={{ color: colors.text.muted }}>
                    File Size: {fileMeta.sizeStr}
                  </Typography>
                </Box>
                <Box className={classes.formatBadge}>{fileMeta.format} Image</Box>
              </Box>

              <Box className={classes.previewActionRow}>
                <Box display="flex" gap="10px">
                  <SecondaryButton
                    size="small"
                    startIcon={<RefreshIcon />}
                    onClick={() => fileInputRef.current && fileInputRef.current.click()}
                    disabled={isLoading}
                  >
                    Replace Image
                  </SecondaryButton>

                  <SecondaryButton
                    size="small"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={handleRemoveFile}
                    disabled={isLoading}
                  >
                    Remove
                  </SecondaryButton>
                </Box>

                <PrimaryButton
                  className={classes.analyzeButton}
                  startIcon={isLoading ? <CircularProgress size={20} color="inherit" /> : <CropFreeIcon />}
                  onClick={handleAnalyze}
                  disabled={isLoading}
                >
                  {isLoading ? "Running Neural Diagnosis..." : "Analyze My Crop"}
                </PrimaryButton>
              </Box>
            </Box>
          )}
        </Box>

        {/* Phase 4: Prediction Results Section */}
        {data && (
          <Box className={classes.resultsCard}>
            <Box className={classes.resultHeaderRow}>
              <Box>
                <Typography variant="caption" style={{ color: colors.text.muted, fontWeight: 700, textTransform: "uppercase" }}>
                  Diagnostic Classification
                </Typography>
                <Typography variant="h4" style={{ fontFamily: typography.fontFamily.heading, fontWeight: 800, color: colors.primary.darkest }}>
                  {predictedClass}
                </Typography>
                {scanTimestamp && (
                  <Typography className={classes.timestampText}>
                    <ScheduleIcon style={{ fontSize: 16 }} />
                    Evaluated on {scanTimestamp}
                  </Typography>
                )}
              </Box>

              <Box display="flex" alignItems="center" gap="24px" flexWrap="wrap">
                <Box className={classes.confidenceBox}>
                  <Typography className={classes.confidenceBig}>{confidenceScore}%</Typography>
                  <Typography className={classes.confidenceLabel}>Confidence</Typography>
                </Box>

                <Box
                  className={`${classes.statusBadge} ${
                    isHealthy
                      ? classes.badgeHealthy
                      : isEarlyBlight
                      ? classes.badgeEarlyBlight
                      : classes.badgeLateBlight
                  }`}
                >
                  {isHealthy ? (
                    <CheckCircleIcon style={{ fontSize: 20 }} />
                  ) : (
                    <WarningIcon style={{ fontSize: 20 }} />
                  )}
                  <span>{predictedClass}</span>
                </Box>
              </Box>
            </Box>

            {/* Condition Explanation for Farmers */}
            <Box className={classes.conditionSummaryCard}>
              <Typography className={classes.summaryTitle}>{explanationInfo.title}</Typography>
              <Typography className={classes.summaryBody}>{explanationInfo.desc}</Typography>
            </Box>

            {/* Three-Class Probability Chart */}
            <ProbabilityComparisonBars
              probabilities={data.probabilities || {}}
              predictedClass={predictedClass}
            />

            <Box mt={3} display="flex" justifyContent="flex-end">
              <SecondaryButton
                startIcon={<RefreshIcon />}
                onClick={handleRemoveFile}
              >
                Scan Another Leaf
              </SecondaryButton>
            </Box>
          </Box>
        )}

        {/* Phase 5: Grad-CAM Explainability Section */}
        {data && data.explanation && (
          <GradCamViewer
            originalImage={data.explanation.original || preview}
            heatmapImage={data.explanation.heatmap}
            overlayImage={data.explanation.overlay}
            predictedClass={predictedClass}
          />
        )}

        {/* Phase 6: Behind the AI Technical Panel */}
        {data && (
          <TechnicalDetailsAccordion
            metrics={data.metrics}
            targetLayer={data.explanation ? data.explanation.target_layer : "conv2d_5"}
          />
        )}

        {/* Phase 7: Next Steps */}
        {data && (
          <DiseaseNextSteps
            predictedClass={predictedClass}
            onNavigateTab={onNavigateTab}
          />
        )}
      </Container>
    </Box>
  );
};

export default DiseaseDetection;
