"use client";

import type { ReactNode } from "react";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { createTheme } from "@mui/material/styles";
import ThemeRegistry from "./ThemeRegistry";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1e5eff" },
    secondary: { main: "#7b1fa2" },
    background: { default: "#f6f8fc" }
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Noto Sans", "Apple Color Emoji", "Segoe UI Emoji"',
    h5: { letterSpacing: -0.3 }
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true }
    },
    MuiCard: {
      styleOverrides: {
        root: { borderRadius: 14 }
      }
    }
  }
});

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeRegistry>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeRegistry>
  );
}
