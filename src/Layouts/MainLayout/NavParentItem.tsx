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
import { SvgColor } from "@/Components/SvgColor";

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
                  <SvgColor
                    color="#FFF"
                    src={`/assets/images/icons/${icon}`}
                    width={16}
                  />
                </ListItemIcon>
              )}
              {Icon && (
                <ListItemIcon sx={{ minWidth: "24px" }}>{Icon}</ListItemIcon>
              )}

              <ListItemText
                slotProps={{
                  primary: {
                    variant: "subtitle2",
                    fontWeight: 600,
                    color: "#FFF",
                  },
                }}
                primary={label}
              />
              <SvgColor
                src="/assets/images/icons/chevron-down.svg"
                color="#FFF"
                width={16}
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
                      backgroundColor: selected
                        ? "rgba(255, 255, 255, 0.30)"
                        : "",
                      "& > #indicator": {
                        backgroundColor: selected ? "#FFF" : "transparent",
                      },
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.20)",

                        "& > #indicator": {
                          backgroundColor: "rgba(255, 255, 255, 0.40)",
                        },
                      },
                      "&:active": {
                        backgroundColor: "rgba(255, 255, 255, 0.40)",
                        "& > #indicator": {
                          backgroundColor: "rgba(255, 255, 255, 0.60)",
                        },
                      },
                      "&:focus-visible": {
                        border: "2px solid #fff",
                        backgroundColor: selected
                          ? "rgba(255, 255, 255, 0.30)"
                          : "transparent",
                      },
                    }}
                    component={Link}
                    to={url}
                  >
                    <SelectIndicator id="indicator" />

                    <ListItemText
                      slotProps={{
                        primary: {
                          variant: "subtitle2",
                          fontWeight: 400,
                          color: "#FFF",
                        },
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
