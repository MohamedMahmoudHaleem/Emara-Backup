import { createTheme, type PaletteOptions } from "@mui/material/styles";

declare module "@mui/material/styles" {
  interface Palette {
    border: {
      main: string;
      secondary: string;
      input: string;
    };
  }

  interface PaletteOptions {
    border?: {
      main: string;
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
    // body1:{
    //   fontSize:"10px"
    // }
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
          borderRadius: "4px",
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
