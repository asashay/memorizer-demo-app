import { createTheme } from "@mui/material/styles";
import type { PaletteColor, PaletteColorOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    tertiary: PaletteColor;
  }
  interface PaletteOptions {
    tertiary?: PaletteColorOptions;
  }
}

/*
 * Color Mapping Guide:
 * Custom Color -> MUI Theme Equivalent
 *
 * #8e44ad (purple) -> theme.palette.secondary.main
 * #3498db (blue) -> theme.palette.primary.main
 * #0a0a12 (dark bg) -> theme.palette.background.default
 * rgba(255,255,255,0.05) -> theme.palette.background.paper
 * rgba(255,255,255,0.07) -> theme.palette.action.hover
 * #fff -> theme.palette.text.primary
 * rgba(255,255,255,0.8) -> theme.palette.text.secondary
 * rgba(255,255,255,0.5) -> theme.palette.text.disabled
 * #FFD700 (gold) -> theme.palette.warning.main
 * rgba(0,0,0,0.8) -> theme.palette.action.disabled
 */

// Create the theme using default MUI colors with dark mode
export const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#3498db", // Blue (was custom blue)
      light: "#ffffff",
    },
    secondary: {
      main: "#8e44ad", // Purple (was custom purple)
    },
    tertiary: {
      main: "#14b8a6", // Vibrant Teal
    },
    background: {
      default: "#0a0a12", // Keep custom dark background
      paper: "rgba(255,255,255,0.05)", // Keep semi-transparent paper
    },
    warning: {
      main: "#FFD700", // Gold for trophy/success
    },
  },
  typography: {
    fontFamily: '"Monospace", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 700,
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          fontSize: "12px",
          display: "flex",
          flexDirection: "column",
          borderRadius: 2,
          fontWeight: 700,
        },
      },
    },
  },
});

// Helper function to create gradients using theme colors
export const createGradient = (color1: string, color2: string) =>
  `linear-gradient(45deg, ${color1} 30%, ${color2} 90%)`;

// Helper function to create reverse gradients
export const createReverseGradient = (color1: string, color2: string) =>
  `linear-gradient(45deg, ${color2} 30%, ${color1} 90%)`;

// Helper function to create text gradients
export const createTextGradient = (color1: string, color2: string) =>
  `linear-gradient(90deg, ${color1}, ${color2})`;

// Helper function to create background gradients
export const createBackgroundGradient = () =>
  "linear-gradient(-45deg, #0f2027, #203a43, #2c5364)";
