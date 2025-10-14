import {
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { Link } from "react-router-dom";
import type { NavItem } from "./navData";

export default function NavItem({ label, icon, path }: NavItem) {
  return (
    <ListItem key={label} disablePadding>
      <ListItemButton component={Link} to={path}>
        {icon && (
          <ListItemIcon sx={{ minWidth: "24px" }}>
            <img src={`/assets/images/icons/${icon}`} alt="" />
          </ListItemIcon>
        )}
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
