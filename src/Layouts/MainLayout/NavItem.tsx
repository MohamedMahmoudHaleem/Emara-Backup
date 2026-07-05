import {
  Box,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";

export const SelectIndicator = styled(Box)(() => ({
  width: "6px",
  height: "24px",
  borderRadius: "9999px",
  position: "absolute",
  left: 0,
}));

export default function NavItem({ label, icon, path, Icon }: NavItem) {
  const pathname = useLocation().pathname;
  const selected = new RegExp(`^${path}(\\/|$)`).test(pathname);
  return (
    <ListItem key={label} disablePadding>
      <ListItemButton
        disableRipple
        {...(path ? { component: Link, to: path } : {})}
        sx={{
          borderRadius: "4px",
          backgroundColor: selected ? "#F3F4F6" : "",
          "& > #indicator": {
            backgroundColor: selected ? "#9DA4AE" : "transparent",
          },
          "&:hover": {
            backgroundColor: "#F3F4F6",

            "& > #indicator": {
              backgroundColor: "#9DA4AE",
            },
          },
          "&:active": {
            backgroundColor: "#E5E7EB",
            "& > #indicator": {
              backgroundColor: "#1F2A37",
            },
          },
          "&:focus-visible": {
            border: "2px solid #161616",
            backgroundColor:selected ? "#F3F4F6" : "transparent",
          },
          "&:focus:not(:focus-visible)": {
            "& > #indicator": {
              backgroundColor: "#1B8354",
            },
            "& .MuiListItemText-root": {
              color: "#1B8354",
            },
            backgroundColor: "#E5E7EB",
          },
        }}
      >
        <SelectIndicator id="indicator" />

        {icon && (
          <ListItemIcon sx={{ minWidth: "24px" }}>
            <img src={`/assets/images/icons/${icon}`} alt="" />
          </ListItemIcon>
        )}

        {Icon && <ListItemIcon sx={{ minWidth: "24px" }}>{Icon}</ListItemIcon>}

        <ListItemText
          slotProps={{
            primary: { variant: "subtitle2", fontWeight: 600 },
          }}
          primary={label}
        />
      </ListItemButton>
    </ListItem>
  );
}
