import {
  Collapse,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";
import { SelectIndicator } from "./NavItem";

export default function NavParentItem({
  label,
  icon,
  children,
  path: parentPath,
  Icon,
}: NavItem) {
  const pathname = useLocation().pathname;

  const isSelected = useCallback(
    (path?: string) =>
      new RegExp(`^${parentPath ? parentPath + path : path}(\\/|$)`).test(
        pathname,
      ),
    [pathname, parentPath],
  );

  const isChildSelected = useMemo(
    () => children?.some(({ path }) => isSelected(path)),
    [children, isSelected],
  );

  const [open, setOpen] = useState(isChildSelected);

  const handleClick = () => {
    setOpen((prev) => !prev);
  };

  useEffect(() => {
    if (isChildSelected) setOpen(isChildSelected);
  }, [isChildSelected]);

  return (
    <>
      {(children?.filter((c) => c?.canView !== false)?.length ?? 0) > 0 && (
        <>
          <ListItem key={label} disablePadding>
            <ListItemButton
              onClick={handleClick}
              sx={{
                borderRadius: "4px",
                "&:focus-visible": {
                  border: "2px solid #161616",
                },
                "&:focus": {
                  backgroundColor: "transparent",
                },
              }}
            >
              {icon && (
                <ListItemIcon sx={{ minWidth: "24px" }}>
                  <img src={`/assets/images/icons/${icon}`} alt="" />
                </ListItemIcon>
              )}
              {Icon && (
                <ListItemIcon sx={{ minWidth: "24px" }}>{Icon}</ListItemIcon>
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
              {children?.map(({ label, path, children, canView }) => {
                if (canView === false) return null;

                const selected = isSelected(path);
                const url: string =
                  (parentPath ? parentPath + path : path) || "";

                if (children)
                  return (
                    <NavParentItem
                      key={label}
                      label={label}
                      children={children}
                      path={url}
                    />
                  );

                return (
                  <ListItemButton
                    key={label}
                    sx={{
                      pr: 4,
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
                        backgroundColor: selected ? "#F3F4F6" : "transparent",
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
                    component={Link}
                    to={url}
                  >
                    <SelectIndicator id="indicator" />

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
      )}
    </>
  );
}
