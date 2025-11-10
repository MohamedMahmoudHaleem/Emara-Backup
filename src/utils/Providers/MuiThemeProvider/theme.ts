import { createTheme, type PaletteOptions } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";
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
    h6: {
      fontSize: "18px",
    },
  },
  palette: {
    primary: {
      main: "#1B8354",
      contrastText: "#fff",
    },
    border: {
      main: "#D2D6DB",
      input: "#9DA4AE",
      secondary: "#E5E7EB",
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
          height: "40px",
          boxShadow: "none",
        },
        outlined: {
          borderColor: "#E0E0E0",
          color: "#333333",
          "&:hover": {
            borderColor: "#BDBDBD",
            backgroundColor: "#F5F5F5",
          },
        },
        endIcon: { margin: 0 },
        startIcon: { margin: 0 },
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
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "1px solid #9DA4AE",
            borderBottom: "2px solid #0D121C",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "1px solid #9DA4AE",
            borderBottom: "2px solid #0D121C",
          },
        },
      },
    },
    MuiPagination: {
      styleOverrides: {
        root: {
          "& .MuiPaginationItem-root": {
            fontSize: "14px",
            "&.Mui-selected": {
              backgroundColor: "transparent",
              color: "#333",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "2px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "20px",
                height: "3px",
                backgroundColor: "#1B8354",
                borderRadius: "2px",
              },
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            },
            "&:hover": {
              backgroundColor: "#f5f5f5",
            },
            "&.Mui-disabled": {
              opacity: 0.3,
            },
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: "1px solid #D2D6DB",
          borderRadius: "8px",
          boxShadow: "0px 24px 48px -12px #1018282E",
          minWidth: "170px",
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
        fullWidth: true,
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          minHeight: "40px",
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            border: "1px solid #9DA4AE",
            borderBottom: "2px solid #0D121C",
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            border: "1px solid #9DA4AE",
            borderBottom: "2px solid #0D121C",
          },
        },
      },
    },
    MuiDateField: {
      defaultProps: {
        slotProps: {
          textField: {
            sx: {},
          },
        },
      },
    },
    // MuiDatePicker: {
    //   defaultProps: {
    //     slotProps: {
    //       textField: {
    //         size: "small",
    //         fullWidth: true,
    //         variant: "outlined",
    //         sx: {
    //           minHeight: "40px",
    //           "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    //             border: "1px solid #9DA4AE",
    //             borderBottom: "2px solid #0D121C",
    //           },
    //           "&:hover .MuiOutlinedInput-notchedOutline": {
    //             border: "1px solid #9DA4AE",
    //             borderBottom: "2px solid #0D121C",
    //           },
    //         },
    //       },
    //     },
    //   },
    // },
  },
});

export default theme;
