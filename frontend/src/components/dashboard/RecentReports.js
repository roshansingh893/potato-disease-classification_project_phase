import React, { useState } from "react";
import {
  Grid,
  Typography,
  Box,
  Dialog,
  DialogContent,
  DialogActions,
  IconButton,
  makeStyles,
} from "@material-ui/core";
import HistoryOutlinedIcon from "@material-ui/icons/HistoryOutlined";
import CropFreeIcon from "@material-ui/icons/CropFree";
import CheckCircleOutlineIcon from "@material-ui/icons/CheckCircleOutline";
import WarningIcon from "@material-ui/icons/Warning";
import CloseIcon from "@material-ui/icons/Close";

import { colors, shadows, borderRadius, typography } from "../../theme/designTokens";
import ReusableCard from "../common/ReusableCard";
import PrimaryButton from "../common/PrimaryButton";
import SecondaryButton from "../common/SecondaryButton";

const useStyles = makeStyles((theme) => ({
  sectionWrapper: {
    marginBottom: "40px",
  },
  cardRoot: {
    backgroundColor: "#ffffff",
    borderRadius: borderRadius.xl,
    padding: "32px",
    border: `1.5px solid ${colors.border.subtle}`,
    boxShadow: shadows.card,
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
    flexWrap: "wrap",
    gap: "12px",
  },
  heading: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 800,
    fontSize: "1.45rem",
    color: colors.primary.darkest,
  },
  reportItemCard: {
    backgroundColor: colors.background.default,
    borderRadius: borderRadius.lg,
    border: `1px solid ${colors.border.light}`,
    padding: "16px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    transition: "all 0.25s ease",
    "&:hover": {
      boxShadow: shadows.hover,
      borderColor: colors.secondary.light,
      transform: "translateY(-2px)",
    },
  },
  thumbRow: {
    display: "flex",
    gap: "14px",
    alignItems: "center",
  },
  thumbnail: {
    width: "72px",
    height: "72px",
    borderRadius: borderRadius.md,
    objectFit: "cover",
    border: `1px solid ${colors.border.light}`,
    backgroundColor: "#ffffff",
    flexShrink: 0,
  },
  reportMeta: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
    flexGrow: 1,
  },
  diseaseBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "4px",
    fontSize: "0.75rem",
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: borderRadius.pill,
    width: "fit-content",
  },
  badgeHealthy: {
    backgroundColor: colors.secondary.surface,
    color: colors.status.healthy,
  },
  badgeDisease: {
    backgroundColor: "#fff2eb",
    color: colors.status.warning,
  },
  reportDate: {
    fontSize: "0.775rem",
    color: colors.text.muted,
  },
  // Empty State
  emptyBox: {
    backgroundColor: colors.background.warmCream,
    borderRadius: borderRadius.lg,
    padding: "44px 20px",
    textAlign: "center",
    border: `1.5px dashed ${colors.border.light}`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyIcon: {
    width: "56px",
    height: "56px",
    borderRadius: borderRadius.circle,
    backgroundColor: "#ffffff",
    color: colors.text.muted,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "14px",
    boxShadow: shadows.subtle,
  },
  emptyTitle: {
    fontFamily: typography.fontFamily.heading,
    fontWeight: 700,
    fontSize: "1.2rem",
    color: colors.primary.darkest,
    marginBottom: "6px",
  },
  emptyDesc: {
    fontSize: "0.9rem",
    color: colors.text.secondary,
    maxWidth: "440px",
    marginBottom: "20px",
    lineHeight: 1.5,
  },
  dialogPaper: {
    borderRadius: borderRadius.lg,
    padding: "16px",
    maxWidth: "540px",
  },
}));

export const RecentReports = ({ reports = [], onScanClick }) => {
  const classes = useStyles();
  const [selectedReport, setSelectedReport] = useState(null);

  const hasReports = reports && reports.length > 0;

  return (
    <Box className={classes.sectionWrapper}>
      <ReusableCard padding="none" className={classes.cardRoot}>
        <Box className={classes.topBar}>
          <Box display="flex" alignItems="center" gap="10px">
            <Typography variant="h5" className={classes.heading}>
              Recent Disease Reports
            </Typography>
            <Typography variant="caption" style={{ color: colors.text.muted, fontWeight: 600 }}>
              {hasReports ? `(${reports.length} Records)` : "(Ready for Scans)"}
            </Typography>
          </Box>

          <Box display="flex" alignItems="center" gap="8px">
            <Typography variant="caption" style={{ color: colors.text.muted, fontSize: "0.8rem" }}>
              {hasReports ? "Live Session Scans (Ready for PostgreSQL sync)" : "Prepared for PostgreSQL Database Integration"}
            </Typography>
          </Box>
        </Box>

        {hasReports ? (
          <Grid container spacing={3}>
            {reports.map((report, idx) => {
              const isHealthy = report.prediction === "Healthy";
              return (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Box className={classes.reportItemCard}>
                    <Box className={classes.thumbRow}>
                      <img
                        src={report.imagePreview || report.thumbnail}
                        alt="Scanned leaf thumbnail"
                        className={classes.thumbnail}
                      />
                      <Box className={classes.reportMeta}>
                        <Box
                          className={`${classes.diseaseBadge} ${
                            isHealthy ? classes.badgeHealthy : classes.badgeDisease
                          }`}
                        >
                          {isHealthy ? <CheckCircleOutlineIcon style={{ fontSize: 13 }} /> : <WarningIcon style={{ fontSize: 13 }} />}
                          <span>{report.prediction}</span>
                        </Box>
                        <Typography style={{ fontWeight: 700, fontSize: "1rem", color: colors.primary.darkest }}>
                          {(parseFloat(report.confidence) * 100).toFixed(1)}% Confidence
                        </Typography>
                        <Typography className={classes.reportDate}>
                          {report.timestamp || "Today"}
                        </Typography>
                      </Box>
                    </Box>

                    <SecondaryButton
                      size="small"
                      fullWidth
                      onClick={() => setSelectedReport(report)}
                    >
                      View Details & Grad-CAM
                    </SecondaryButton>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          /* Honest Empty State - No Fabricated Records */
          <Box className={classes.emptyBox}>
            <Box className={classes.emptyIcon}>
              <HistoryOutlinedIcon style={{ fontSize: 30 }} />
            </Box>
            <Typography className={classes.emptyTitle}>
              No diagnostic reports on record yet.
            </Typography>
            <Typography className={classes.emptyDesc}>
              When you scan crop leaves, diagnostic logs with confidence percentages and Grad-CAM neural overlays will automatically be archived here for easy comparison across harvest cycles.
            </Typography>
            <PrimaryButton
              startIcon={<CropFreeIcon />}
              onClick={onScanClick}
            >
              Start Leaf Diagnostic
            </PrimaryButton>
          </Box>
        )}
      </ReusableCard>

      {/* Report Details Modal */}
      <Dialog
        open={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        classes={{ paper: classes.dialogPaper }}
        aria-labelledby="report-detail-dialog"
      >
        {selectedReport && (
          <>
            <Box display="flex" justifyContent="space-between" alignItems="center" p={1}>
              <Typography variant="h6" style={{ fontWeight: 800, color: colors.primary.darkest }}>
                Scan Report: {selectedReport.prediction}
              </Typography>
              <IconButton onClick={() => setSelectedReport(null)} size="small">
                <CloseIcon />
              </IconButton>
            </Box>

            <DialogContent style={{ padding: "16px 8px" }}>
              <Box mb={2} textAlign="center">
                <img
                  src={
                    (selectedReport.explanation && (selectedReport.explanation.overlay || selectedReport.explanation.heatmap)) ||
                    selectedReport.imagePreview ||
                    selectedReport.thumbnail
                  }
                  alt="Diagnostic Grad-CAM view"
                  style={{ width: "100%", maxHeight: "260px", objectFit: "contain", borderRadius: 12, backgroundColor: "#f8f9fa" }}
                />
              </Box>
              <Typography variant="body2" style={{ color: colors.text.secondary }}>
                <strong>Diagnosis:</strong> {selectedReport.prediction} ({((parseFloat(selectedReport.confidence) || 0) * 100).toFixed(2)}% confidence)
              </Typography>
              <Typography variant="caption" display="block" style={{ color: colors.text.muted, marginTop: 4 }}>
                Timestamp: {selectedReport.timestamp || "Current Session"} | Model: 15-Layer Sequential CNN
              </Typography>
            </DialogContent>

            <DialogActions>
              <SecondaryButton onClick={() => setSelectedReport(null)}>
                Close
              </SecondaryButton>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default RecentReports;
