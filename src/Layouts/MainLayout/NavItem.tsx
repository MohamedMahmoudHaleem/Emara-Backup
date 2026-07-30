import { SvgColor } from "@/Components/SvgColor";
import { getUnreadNotificationsCountService } from "@/services/notifications";
import {
  Badge,
  Box,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "react-router-dom";
import type { NavItem } from "./navData";

export const SelectIndicator = styled(Box)(() => ({
  width: "6px",
  height: "24px",
  borderRadius: "9999px",
  position: "absolute",
  left: 0,
}));

export default function NavItem({ label, icon, path, Icon, type }: NavItem) {
  const pathname = useLocation().pathname;
  const selected = new RegExp(`^${path}(\\/|$)`).test(pathname);

  const { data } = useQuery({
    queryFn: getUnreadNotificationsCountService,
    queryKey: ["get-unread-notifications-count"],
    enabled: type === "notification",
  });

  return (
    <ListItem key={label} disablePadding>
      <ListItemButton
        disableRipple
        {...(path ? { component: Link, to: path } : {})}
        sx={{
          borderRadius: "4px",
          backgroundColor: selected ? "rgba(255, 255, 255, 0.30)" : "",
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
      >
        <SelectIndicator id="indicator" />

        {icon && (
          <ListItemIcon sx={{ minWidth: "24px" }}>
            <SvgColor
              color="#FFF"
              src={`/assets/images/icons/${icon}`}
              width={16}
            />
          </ListItemIcon>
        )}

        {Icon && <ListItemIcon sx={{ minWidth: "24px" }}>{Icon}</ListItemIcon>}

        <ListItemText
          slotProps={{
            primary: {
              variant: "subtitle2",
              fontWeight: 600,
              color: "#FFFFFF",
            },
          }}
          primary={label}
        />
        {type === "notification" && data && (
          <Badge
            color="primary"
            badgeContent={data?.data?.count ?? 0}
            max={20}
            sx={{ mr: 5 }}
          />
        )}
      </ListItemButton>
    </ListItem>
  );
}
