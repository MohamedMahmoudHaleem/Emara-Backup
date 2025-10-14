import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import type { NavItem } from "./navData";

export default function NavParentItem({ label, icon, children }: NavItem) {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <ListItem key={label} disablePadding>
        <ListItemButton onClick={handleClick}>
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
          <img
            src="/assets/images/icons/chevron-down.svg"
            alt=""
            style={{
              transform: open ? "rotate(180deg)" : "",
              transition: "all 0.2s",
            }}
          />
        </ListItemButton>
      </ListItem>
      <Collapse in={open} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          {children?.map(({ label, path }) => (
            <ListItemButton sx={{ pr: 4 }} component={Link} to={path}>
              <ListItemText
                slotProps={{
                  primary: { variant: "subtitle2", fontWeight: 400 },
                }}
                primary={label}
              />
            </ListItemButton>
          ))}
        </List>
      </Collapse>
    </>
  );
}
