import React from "react";
import { Box, makeStyles } from "@material-ui/core";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { colors } from "../../theme/designTokens";

const useStyles = makeStyles((theme) => ({
  rootLayout: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: colors.background.default,
    position: "relative",
    // Subtle agricultural pattern / warm gradient
    backgroundImage: `
      radial-gradient(circle at 10% 20%, rgba(82, 183, 136, 0.04) 0%, transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(45, 106, 79, 0.05) 0%, transparent 45%)
    `,
    backgroundAttachment: "fixed",
  },
  contentContainer: {
    flexGrow: 1,
    display: "flex",
    flexDirection: "column",
  },
}));

export const MainLayout = ({ activeTab, onTabChange, children }) => {
  const classes = useStyles();

  return (
    <Box className={classes.rootLayout}>
      <Navbar activeTab={activeTab} onTabChange={onTabChange} />
      <main className={classes.contentContainer}>{children}</main>
      <Footer />
    </Box>
  );
};

export default MainLayout;
