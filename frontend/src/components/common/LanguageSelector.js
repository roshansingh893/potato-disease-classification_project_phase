import React, { useState } from "react";
import {
  Button,
  Menu,
  MenuItem,
  makeStyles,
  Box,
  Typography,
} from "@material-ui/core";
import TranslateIcon from "@material-ui/icons/Translate";
import KeyboardArrowDownIcon from "@material-ui/icons/KeyboardArrowDown";
import CheckIcon from "@material-ui/icons/Check";
import { colors, borderRadius, shadows } from "../../theme/designTokens";

const LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
  { code: "doi", name: "Dogri", nativeName: "डोगरी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
];

const useStyles = makeStyles((theme) => ({
  selectorButton: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    backdropFilter: "blur(8px)",
    color: colors.primary.darkest,
    border: `1px solid ${colors.border.light}`,
    borderRadius: borderRadius.pill,
    padding: "6px 14px",
    textTransform: "none",
    fontWeight: 600,
    fontSize: "0.875rem",
    gap: "6px",
    transition: "all 0.2s ease",
    "&:hover": {
      backgroundColor: "#ffffff",
      borderColor: colors.secondary.light,
      boxShadow: shadows.subtle,
    },
  },
  menuPaper: {
    borderRadius: borderRadius.md,
    boxShadow: shadows.elevated,
    border: `1px solid ${colors.border.subtle}`,
    marginTop: "8px",
    minWidth: "180px",
  },
  menuItem: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 16px",
    fontSize: "0.9rem",
    fontWeight: 500,
    color: colors.text.primary,
    "&:hover": {
      backgroundColor: colors.secondary.surface,
      color: colors.primary.dark,
    },
  },
  activeMenuItem: {
    backgroundColor: `${colors.secondary.surface} !important`,
    color: `${colors.primary.darkest} !important`,
    fontWeight: "700 !important",
  },
  langLabel: {
    display: "flex",
    flexDirection: "column",
  },
  nativeName: {
    fontWeight: 600,
  },
  englishName: {
    fontSize: "0.75rem",
    color: colors.text.muted,
  },
  checkIcon: {
    fontSize: "18px",
    color: colors.secondary.dark,
  },
}));

export const LanguageSelector = ({
  selectedCode,
  currentLanguage,
  language,
  onLanguageChange,
  variant,
}) => {
  const classes = useStyles();
  const [anchorEl, setAnchorEl] = useState(null);

  const getCleanCode = (val) => {
    if (!val) return null;
    if (typeof val === "object" && val.code) return String(val.code).toLowerCase().trim();
    if (typeof val === "string") {
      const trimmed = val.trim().toLowerCase();
      if (trimmed === "[object object]" || !trimmed) return null;
      return trimmed;
    }
    return null;
  };

  const propCode = getCleanCode(selectedCode) || getCleanCode(currentLanguage) || getCleanCode(language);

  const [localLang, setLocalLang] = useState(() => {
    let initialCode = propCode;
    if (!initialCode && typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("kisanai_language");
        initialCode = getCleanCode(stored);
      } catch (e) {}
    }
    return (initialCode && LANGUAGES.find((l) => l.code === initialCode)) || LANGUAGES[0];
  });

  // Keep local state in sync when prop changes
  React.useEffect(() => {
    if (propCode) {
      const match = LANGUAGES.find((l) => l.code === propCode);
      if (match) setLocalLang(match);
    }
  }, [propCode]);

  const currentLang = (propCode && LANGUAGES.find((l) => l.code === propCode)) || localLang;

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (lang) => {
    setLocalLang(lang);
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        localStorage.setItem("kisanai_language", lang.code);
        window.dispatchEvent(new Event("storage"));
      }
    } catch (e) {}
    if (onLanguageChange) {
      onLanguageChange(lang);
    }
    handleClose();
  };

  return (
    <>
      <Button
        className={classes.selectorButton}
        onClick={handleClick}
        startIcon={<TranslateIcon style={{ fontSize: 18, color: colors.primary.main }} />}
        endIcon={<KeyboardArrowDownIcon style={{ fontSize: 18, color: colors.text.muted }} />}
        aria-controls="language-menu"
        aria-haspopup="true"
      >
        <span>{currentLang.nativeName}</span>
      </Button>

      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
        classes={{ paper: classes.menuPaper }}
        getContentAnchorEl={null}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        {LANGUAGES.map((lang) => {
          const isSelected = lang.code === currentLang.code;
          return (
            <MenuItem
              key={lang.code}
              onClick={() => handleSelect(lang)}
              className={`${classes.menuItem} ${isSelected ? classes.activeMenuItem : ""}`}
            >
              <Box className={classes.langLabel}>
                <Typography className={classes.nativeName}>{lang.nativeName}</Typography>
                <Typography className={classes.englishName}>{lang.name}</Typography>
              </Box>
              {isSelected && <CheckIcon className={classes.checkIcon} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default LanguageSelector;
