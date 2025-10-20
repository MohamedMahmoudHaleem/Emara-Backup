import { createTheme, type PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    border: {
      secondary: string;
      input: string;
    };
    bg: {
      secondary: string;
    };
  }

  interface PaletteOptions {
    border?: {
      secondary: string;
      input: string;
    };
    bg: {
      secondary: string;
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
    bg: {
      secondary: "#F9FAFB",
    },
    text: {
      primary: "#161616",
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
          gap: "8px",
          padding: "6px 12px",
          borderRadius: "4px",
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
