import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#B8860B",
      light: "#D4A745",
      dark: "#8B6508",
      contrastText: "#FFFFFF",
    },
    secondary: {
      main: "#2C3E50",
      light: "#3D5266",
      dark: "#1A252F",
    },
    error: {
      main: "#E74C3C",
    },
    background: {
      default: "#FDFCFA",
      paper: "#FFFFFF",
    },
    text: {
      primary: "#2C3E50",
      secondary: "#6B7B8D",
    },
  },
  typography: {
    fontFamily: "'Inter', 'Lato', 'Helvetica Neue', Arial, sans-serif",
    h1: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h2: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.01em",
    },
    h3: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h4: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 600,
    },
    h5: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 500,
    },
    h6: {
      fontFamily: "'Playfair Display', Georgia, serif",
      fontWeight: 500,
    },
    subtitle1: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 500,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
    body1: {
      fontFamily: "'Inter', sans-serif",
      fontSize: "1rem",
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: "'Inter', sans-serif",
      fontSize: "0.9rem",
      lineHeight: 1.7,
    },
    button: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: 600,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 6,
          padding: "12px 32px",
          fontSize: "0.82rem",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        },
        contained: {
          boxShadow: "0 2px 8px rgba(184, 134, 11, 0.2)",
          "&:hover": {
            boxShadow: "0 4px 16px rgba(184, 134, 11, 0.3)",
            transform: "translateY(-1px)",
          },
        },
        outlined: {
          borderWidth: 2,
          "&:hover": {
            borderWidth: 2,
            transform: "translateY(-1px)",
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: "none",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
        },
      },
    },
  },
});

export default theme;
