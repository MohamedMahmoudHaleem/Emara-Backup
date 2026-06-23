import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";

export const SelectIndicator = styled("div")(() => ({
  width: "6px",
  height: "24px",
  backgroundColor: "#9DA4AE",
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
        {...(path ? { component: Link, to: path } : {})}
        sx={{ borderRadius: "4px", backgroundColor: selected ? "#F3F4F6" : "" }}
      >
        {selected && <SelectIndicator />}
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
