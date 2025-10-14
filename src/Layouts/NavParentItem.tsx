import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";

export default function NavParentItem({ label, icon, children }: NavItem) {
  const pathname = useLocation().pathname;
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  const isSelected = useMemo(() => {
    const isRoot = (href: string | undefined) =>
      href === "/" && (pathname === "/en" || pathname === "/ar");

    const matchesHref = (href: string | undefined) => {
      if (!href) return false;
      if (isRoot(href)) return true;

      return (
        pathname === `/en${href}` ||
        pathname === `/ar${href}` ||
        pathname.startsWith(`/en${href}/`) ||
        pathname.startsWith(`/ar${href}/`)
      );
    };

    return children?.some((child) => matchesHref(child.path));
  }, [pathname, children]);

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
          {children?.map(({ label, path }) => {
            const selected = path === pathname || pathname.includes(path || "");

            return (
              <ListItemButton sx={{ pr: 4 }} component={Link} to={path}>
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
