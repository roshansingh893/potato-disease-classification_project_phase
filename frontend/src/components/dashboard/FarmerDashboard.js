import React from "react";
import { Container, makeStyles } from "@material-ui/core";

import DashboardHeader from "./DashboardHeader";
import QuickActions from "./QuickActions";
import CropHealthOverview from "./CropHealthOverview";
import RecentReports from "./RecentReports";
import FarmingGuidance from "./FarmingGuidance";
import WeatherSection from "./WeatherSection";

const useStyles = makeStyles((theme) => ({
  dashboardRoot: {
    paddingTop: "32px",
    paddingBottom: "64px",
  },
}));

export const FarmerDashboard = ({
  onScanClick,
  onAIClick,
  onMyFarmClick,
  onGuidanceClick,
  scanStats = { totalScans: 0, healthyScans: 0, diseaseScans: 0, lastScanDate: null },
  reports = [],
}) => {
  const classes = useStyles();

  return (
    <div className={classes.dashboardRoot}>
      <Container maxWidth="xl">
        {/* 1. Dashboard Welcome & Header */}
        <DashboardHeader />

        {/* 2. Quick Action Cards */}
        <QuickActions
          onScanClick={onScanClick}
          onAIClick={onAIClick}
          onMyFarmClick={onMyFarmClick}
        />

        {/* 3. Crop Health Overview */}
        <CropHealthOverview
          scanStats={scanStats}
          onScanClick={onScanClick}
        />

        {/* 4. Recent Disease Reports */}
        <RecentReports
          reports={reports}
          onScanClick={onScanClick}
        />

        {/* 5. Farming Guidance Section */}
        <FarmingGuidance onGuidanceClick={onGuidanceClick} />

        {/* 6. Weather & Advisory Layout Section */}
        <WeatherSection />
      </Container>
    </div>
  );
};

export default FarmerDashboard;
