import { styled, Switch } from "@mui/material";

export const CustomSwitch = styled(Switch)(({ theme }) => ({
  width: 48,
  height: 24,
  padding: 0,
  display: "flex",
  "&:active": {
    "& .MuiSwitch-thumb": {
      width: 16,
    },
  },

  "& .MuiSwitch-switchBase": {
    padding: 4,
    "&.Mui-checked": {
      transform: "translateX(22px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: "#1B8354",
        border: "none",
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: "#fff",
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        backgroundColor: "#D2D6DB",
      },

      "&.Mui-disabled": {
        "& .MuiSwitch-thumb": {
          backgroundColor: "#fff",
        },
      },
    },
    "&.Mui-disabled": {
      "& .MuiSwitch-track": {
        borderColor: "#9DA4AE",
      },
      "& .MuiSwitch-thumb": {
        backgroundColor: "#D2D6DB",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 16,
    height: 16,
    borderRadius: "50%",
    transition: theme.transitions.create(["width"], {
      duration: 200,
    }),
    backgroundColor: "#0D121C",
    boxShadow: "none",
  },
  "& .MuiSwitch-track": {
    borderRadius: "9999px",
    opacity: 1,
    backgroundColor: "#fff",
    boxSizing: "border-box",
    border: "1px solid #0D121C",
  },
}));
