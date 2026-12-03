import React, { useRef, useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import PhotoCameraIcon from "@material-ui/icons/PhotoCamera";
import RefreshIcon from "@material-ui/icons/Refresh";
import VideocamOffOutlinedIcon from "@material-ui/icons/VideocamOffOutlined";

import { colors, borderRadius } from "../../theme/designTokens";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

const useStyles = makeStyles((theme) => ({
  dialogPaper: {
    borderRadius: borderRadius.xl,
    padding: "8px",
    maxWidth: "580px",
    width: "100%",
    backgroundColor: "#ffffff",
  },
  headerBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 16px 8px 16px",
  },
  dialogTitle: {
    fontWeight: 800,
    fontSize: "1.25rem",
    color: colors.primary.darkest,
  },
  videoContainer: {
    position: "relative",
    width: "100%",
    height: "360px",
    backgroundColor: "#081c15",
    borderRadius: borderRadius.lg,
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  video: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
  viewfinderFrame: {
    position: "absolute",
    width: "75%",
    height: "75%",
    border: `2px dashed ${colors.secondary.light}`,
    borderRadius: borderRadius.md,
    boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.4)",
    pointerEvents: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    "&::before": {
      content: '""',
      position: "absolute",
      top: "10px",
      left: "10px",
      width: "20px",
      height: "20px",
      borderTop: `3px solid ${colors.secondary.main}`,
      borderLeft: `3px solid ${colors.secondary.main}`,
    },
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: "10px",
      right: "10px",
      width: "20px",
      height: "20px",
      borderBottom: `3px solid ${colors.secondary.main}`,
      borderRight: `3px solid ${colors.secondary.main}`,
    },
  },
  guideText: {
    position: "absolute",
    bottom: "16px",
    backgroundColor: "rgba(8, 28, 21, 0.8)",
    color: "#ffffff",
    padding: "6px 14px",
    borderRadius: borderRadius.pill,
    fontSize: "0.8rem",
    fontWeight: 600,
  },
  errorContainer: {
    padding: "36px 20px",
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "12px",
    color: colors.status.warning,
  },
}));

export const CameraCaptureModal = ({ open, onClose, onCapture }) => {
  const classes = useStyles();
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [cameraError, setCameraError] = useState("");
  const [facingMode, setFacingMode] = useState("environment");

  const startCamera = async (mode = "environment") => {
    setCameraError("");
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
    }

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Browser camera API is not supported in this environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: mode },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn("Camera access error:", err);
      setCameraError(
        err.name === "NotAllowedError" || err.name === "PermissionDeniedError"
          ? "Camera permission was denied. Please allow camera access in your browser settings to scan live leaf samples."
          : "Could not start camera feed. Please check your camera connection or use file upload."
      );
    }
  };

  useEffect(() => {
    if (open) {
      startCamera(facingMode);
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [open, facingMode]);

  const handleCapture = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File([blob], `leaf_photo_${Date.now()}.jpg`, {
          type: "image/jpeg",
          lastModified: Date.now(),
        });
        onCapture(capturedFile);
        onClose();
      },
      "image/jpeg",
      0.95
    );
  };

  const handleSwitchCamera = () => {
    const nextMode = facingMode === "environment" ? "user" : "environment";
    setFacingMode(nextMode);
    startCamera(nextMode);
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      classes={{ paper: classes.dialogPaper }}
      aria-labelledby="camera-capture-dialog"
      maxWidth="sm"
      fullWidth
    >
      <Box className={classes.headerBox}>
        <Typography className={classes.dialogTitle}>
          Live Leaf Camera
        </Typography>
        <IconButton size="small" onClick={onClose} aria-label="Close camera">
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent style={{ padding: "8px 16px" }}>
        {cameraError ? (
          <Box className={classes.errorContainer}>
            <VideocamOffOutlinedIcon style={{ fontSize: 44, color: colors.status.warning }} />
            <Typography variant="body2" style={{ color: colors.text.primary, fontWeight: 600 }}>
              {cameraError}
            </Typography>
            <Typography variant="caption" style={{ color: colors.text.muted }}>
              Tip: You can take a photo with your mobile or device camera and upload it using the "Browse Files" button.
            </Typography>
          </Box>
        ) : (
          <Box className={classes.videoContainer}>
            <video ref={videoRef} className={classes.video} playsInline muted />
            <Box className={classes.viewfinderFrame} />
            <Typography className={classes.guideText}>
              Center the potato leaf inside the frame
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions style={{ padding: "12px 16px", justifyContent: "space-between" }}>
        {!cameraError && (
          <SecondaryButton
            size="small"
            startIcon={<RefreshIcon />}
            onClick={handleSwitchCamera}
          >
            Switch Camera
          </SecondaryButton>
        )}
        <Box display="flex" gap="10px" ml="auto">
          <SecondaryButton size="small" onClick={onClose}>
            Cancel
          </SecondaryButton>
          {!cameraError && (
            <PrimaryButton
              size="small"
              startIcon={<PhotoCameraIcon />}
              onClick={handleCapture}
            >
              Capture Leaf
            </PrimaryButton>
          )}
        </Box>
      </DialogActions>
    </Dialog>
  );
};

export default CameraCaptureModal;

