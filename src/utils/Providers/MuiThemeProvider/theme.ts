import { CssVarsTheme, OutlinedInputProps, Theme } from "@mui/material";
import {
  createTheme,
  Interpolation,
  type PaletteOptions,
} from "@mui/material/styles";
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

const inputStyles: Interpolation<
  OutlinedInputProps &
    Record<string, unknown> & {
      ownerState: OutlinedInputProps & Record<string, unknown>;
    } & {
      theme: Omit<Theme, "components" | "palette"> & CssVarsTheme;
    }
> = {
  minHeight: "40px",

  "&:has(.MuiInputBase-readOnly) .MuiOutlinedInput-notchedOutline": {
    cursor: "default",
    border: "1px solid #D2D6DB",
    "&:hover": {
      border: "1px solid #D2D6DB !important",
    },
  },

  "&:not(:has(input[readonly])):not(:has(.Mui-readOnly)):not(.Mui-error):not(.MuiInputBase-readOnly).Mui-focused .MuiOutlinedInput-notchedOutline":
    {
      border: "1px solid #9DA4AE",
      borderBottom: "2px solid #0D121C",
    },

  "&.Mui-error .MuiOutlinedInput-notchedOutline": {
    border: "1px solid #B42318 !important",
  },

  "&:not(:has(input[readonly])):not(:has(.Mui-readOnly)):not(.Mui-error):not(.MuiInputBase-readOnly):hover .MuiOutlinedInput-notchedOutline":
    {
      border: "1px solid #384250",
    },
  "&:not(:has(input[readonly])):not(:has(.Mui-readOnly)):not(.Mui-error):not(.MuiInputBase-readOnly):hover.Mui-focused .MuiOutlinedInput-notchedOutline":
    {
      border: "1px solid #384250",
      borderBottom: "2px solid #0D121C",
    },
  "& legend": { display: "none" },
  "& fieldset": {
    top: 0,
  },
};

const getTheme = (fontSize?: number) =>
  createTheme({
    direction: "rtl",
    typography: {
      fontSize: fontSize ? fontSize - 2 : 14,
      allVariants: {
        fontFamily: `IBM Plex Sans Arabic`,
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
      secondary: {
        main: "#F3F4F6",
        contrastText: "#161616",
      },
      border: {
        main: "#D2D6DB",
        input: "#9DA4AE",
        secondary: "#E5E7EB",
      },
      bg: {
        secondary: "#F3F4F6",
      },
      text: {
        primary: "#161616",
      },
      error: {
        main: "#b42318",
      },
      action: {
        disabled: "#9DA4AE",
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
      MuiButtonBase: {
        defaultProps: {
          disableRipple: true,
        },
      },
      MuiButton: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
          root: {
            gap: "8px",
            padding: "6px 12px",
            borderRadius: "4px",
            height: "40px",
            boxShadow: "none",
            "&:hover": { boxShadow: "none" },
          },
          outlinedPrimary: {
            borderColor: "#D2D6DB",
            color: "#161616",
            "&:hover": {
              borderColor: "#E5E7EB",
              backgroundColor: "#F3F4F6",
            },
            "&:active": {
              backgroundColor: "#E5E7EB",
              borderColor: "#D2D6DB",
            },
            "&:focus:not(:focus-visible)": {
              backgroundColor: "#E5E7EB",
              borderColor: "#D2D6DB",
              boxShadow: "none",
            },
            "&:focus-visible": {
              outline: "2px solid #161616",
              boxShadow: "none",
            },
          },
          containedPrimary: {
            "&:hover": { backgroundColor: "#166A45" },
            "&:active": { backgroundColor: "#104631" },
            "&:focus-visible": {
              border: "1px solid #fff",
              outline: "2px solid #161616",
              boxShadow: "none",
            },
            "&:focus:not(:focus-visible)": {
              backgroundColor: "#104631",
              boxShadow: "none",
            },
          },
          containedSecondary: {
            "&:hover": { backgroundColor: "#E5E7EB" },
            "&:active": { backgroundColor: "#E5E7EB" },
            "&:focus-visible": {
              outline: "2px solid #161616",
              boxShadow: "none",
            },
            "&:focus:not(:focus-visible)": {
              backgroundColor: "#E5E7EB",
              boxShadow: "none",
            },
          },
          containedError: {
            backgroundColor: "#D92D20",
            "&:active": { backgroundColor: "#7A271A" },
            "&:focus-visible": {
              border: "1px solid #fff",
              outline: "2px solid #161616",
              boxShadow: "none",
            },
          },
          textInherit: {
            "&:hover": { backgroundColor: "#F3F4F6" },
            "&:active": { backgroundColor: "#E5E7EB" },
          },
          endIcon: { margin: 0 },
          startIcon: { margin: 0 },
        },
      },
      MuiIconButton: {
        defaultProps: { disableRipple: true },
        styleOverrides: {
          root: {
            "&:hover": { backgroundColor: "#F3F4F6" },
            "&:active": { backgroundColor: "#E5E7EB" },
            "&:focus:not(:focus-visible)": { backgroundColor: "#E5E7EB" },
            "&:focus-visible": { outline: "2px solid #161616" },
          },
        },
      },
      MuiInputBase: {
        defaultProps: { size: "small" },
        styleOverrides: {
          input: {
            "&[readonly]": {
              cursor: "default",
            },
            borderColor: "#D2D6DB !important",
          },
          root: {
            "& .MuiInputBase-input::placeholder": {
              color: "#384250",
            },
            "&:not(:has(input[readonly])):not(:has(.Mui-readOnly)):not(.Mui-error):not(.Mui-disabled):not(.MuiInputBase-readOnly):active":
              {
                backgroundColor: "#F3F4F6",
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "#9DA4AE !important",
                  borderBottom: "1px solid #9DA4AE !important",
                },
                "&:before": {
                  content: '""',
                  position: "absolute",
                  height: "2px",
                  maxWidth: "112px",
                  width: "100%",
                  bottom: 0,
                  backgroundColor: "#0D121C",
                  right: "50%",
                  transform: "translate(50%, 0)",
                  zIndex: 2,
                },
              },
            "&.Mui-error:active": {
              borderBottom: "1px solid #B42318",
            },
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { ...inputStyles },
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
            ...inputStyles,
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            padding: "8px !important",
            marginRight: "8px",
            "&:hover": {
              backgroundColor: "#F3F4F6",
            },
            "&:active": {
              backgroundColor: "#F3F4F6",
            },
            "&:active .MuiSvgIcon-root": {
              fill: "#6C737F",
              position: "relative",
            },
            "&:active::before": {
              content: '""',
              position: "absolute",
              backgroundColor: "#D2D6DB",
              borderRadius: "4px",
              top: 12,
              bottom: 12,
              right: 12,
              left: 12,
            },
            "& svg": {
              width: 24,
            },
            "&.Mui-focusVisible .MuiSvgIcon-root": {
              borderRadius: "2px",
              outline: "2px solid #161616",
              outlineOffset: "-1px",
            },
          },
        },
      },
      MuiFormHelperText: {
        styleOverrides: {
          root: {
            fontSize: "14px",
            marginLeft: 0,
            "&.Mui-error": {
              display: "flex",
              alignItems: "center",
              gap: 8,

              "&::before": {
                content: '""',
                display: "inline-block",
                width: 16,
                height: 16,
                backgroundRepeat: "no-repeat",
                backgroundSize: "contain",
                backgroundImage: `url("/assets/images/icons/error-alert.svg")`,
                flexShrink: 0,
              },
            },
          },
        },
      },
      MuiPagination: {
        styleOverrides: {
          root: {
            "& .MuiPaginationItem-root": {
              minWidth: "24px",
              height: "24px",
              borderRadius: "4px",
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
                  width: "16px",
                  height: "3px",
                  backgroundColor: "#1B8354",
                  borderRadius: "9999px",
                },
                "&:hover": {
                  backgroundColor: "#F3F4F6",
                },
                "&:focus-visible": {
                  backgroundColor: "transparent",
                  outline: "2px solid #161616",
                },
                "&:active": { backgroundColor: "#E5E7EB !important" },
                "&:focus": { backgroundColor: "#E5E7EB" },
              },
              "&:active": { backgroundColor: "#E5E7EB !important" },
              "&:focus": { backgroundColor: "#E5E7EB" },
              "&:focus-visible": {
                backgroundColor: "transparent",
                outline: "2px solid #161616",
              },
              "&:hover": {
                backgroundColor: "#F3F4F6",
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
      MuiSelect: {
        defaultProps: {
          MenuProps: {
            sx: { mt: 1 },
          },
        },
      },
      MuiContainer: {
        defaultProps: { maxWidth: "xl", disableGutters: true },
      },
    },
  });

export default getTheme;
