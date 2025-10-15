import { createTheme, type PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    border: {
      main: string;
      hover: string;
    };
    textButton: {
      main: string;
    };
    backgroundButton: {
      hover: string;
    };
  }

  interface PaletteOptions {
    border?: {
      main: string;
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
      main: "#E0E0E0",
      hover: "#BDBDBD",
    },
    textButton: {
      main: "#333333",
    },
    backgroundButton: {
      hover: "#F5F5F5",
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
          direction: "rtl",
          gap: "8px",
          padding: "8px 16px",
          borderRadius: "8px",
          textTransform: "none",
        },
        outlined: ({ theme }) => ({
          borderColor: theme.palette.border.main,
          color: theme.palette.textButton.main,
          "&:hover": {
            borderColor: theme.palette.border.hover,
            backgroundColor: theme.palette.backgroundButton.hover,
          },
        }),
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
