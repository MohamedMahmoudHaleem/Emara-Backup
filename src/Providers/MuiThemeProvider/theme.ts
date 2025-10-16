import { createTheme, type PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    border: {
      secondary: string;
      input: string;
    };
  }

  interface PaletteOptions {
    border?: {
      secondary: string;
      input: string;
    };
  }
}

const theme = createTheme({
  direction: "rtl",
  typography: {
    allVariants: {
      fontFamily: `IBM Plex Sans Arabic`,
      textAlign: "right",
    },
  },
  palette: {
    primary: {
      main: "#1B8354",
      contrastText: "#fff",
    },
    border: {
      secondary: "#D2D6DB",
      input: "#9DA4AE",
    },
  } as PaletteOptions,
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @font-face {
          font-family: 'IBM Plex Sans Arabic';
        }
      `,
    },
    MuiButton: {
      styleOverrides: {
        root: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          gap: "8px",
          padding: "8px 16px",
          borderRadius: "8px",
          textTransform: "none",
        },
        outlined: {
          borderColor: "#E0E0E0",
          color: "#333333",
          "&:hover": {
            borderColor: "#BDBDBD",
            backgroundColor: "#F5F5F5",
          },
        },
      },
      defaultProps: {
        size: "small",
      },
    },
    MuiInputBase: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: {
          minHeight: "40px",
        },
      },
    },
  },
});

export default theme;
