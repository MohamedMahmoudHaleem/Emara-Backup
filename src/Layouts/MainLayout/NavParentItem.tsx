import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";
import { SelectIndicator } from "./NavItem";

export default function NavParentItem({
  label,
  icon,
  children,
  path: parentPath,
}: NavItem) {
  const pathname = useLocation().pathname;
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  return (
    <>
      <ListItem key={label} disablePadding>
        <ListItemButton style={{ borderRadius: "4px" }} onClick={handleClick}>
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
          {children?.map(({ label, path, children }) => {
            const selected = path === pathname || pathname.includes(path || "");

            if (children)
              return (
                <NavParentItem
                  key={label}
                  label={label}
                  children={children}
                  path={parentPath ? parentPath + path : path}
                />
              );

            return (
              <ListItemButton
                key={label}
                sx={{
                  pr: 4,
                  borderRadius: "4px",
                  backgroundColor: selected ? "#F3F4F6" : "",
                }}
                component={Link}
                to={parentPath ? parentPath + path : path}
              >
                {selected && <SelectIndicator />}

                <ListItemText
                  slotProps={{
                    primary: { variant: "subtitle2", fontWeight: 400 },
                  }}
                  primary={label}
                />
              </ListItemButton>
            );
          })}
        </List>
      </Collapse>
    </>
  );
}
