import DeleteDialogue from "@/Components/DeleteDialogue";
import { SvgColor } from "@/Components/SvgColor";
import styled from "@emotion/styled";
import {
  Avatar,
  Box,
  Button,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { accountActions } from "./navData";
import { useQuery } from "@tanstack/react-query";
import { getMenuProfileService } from "@/services/profile";

const MenuButton = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
}));

export default function AccountMenu() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [logoutOpen, setOpenLogout] = useState(false);

  const { data: profile, isPending } = useQuery<{
    id: number;
    name: string;
    job_title: string;
    avatar: { url: string };
  }>({
    queryKey: ["get-menu-profile"],
    queryFn: getMenuProfileService,
  });

  const openLogout = () => setOpenLogout(true);
  const closeLogout = () => setOpenLogout(false);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
    closeLogout();
  };

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (href?: string) => () => {
    if (href) navigate(href);
    setAnchorEl(null);
  };
  const menuClick = (func: () => void) => () => {
    func();
    setAnchorEl(null);
  };
  return (
    <div>
      <DeleteDialogue
        title="تسجيل الخروج"
        subtitle="هل أنت متأكد من رغبتك في تسجيل الخروج من الحساب؟ يُمكنك تسجيل الدخول مرة أخرى في أي وقت"
        open={logoutOpen}
        close={closeLogout}
        onDelete={logout}
        icon={
          <SvgColor
            width={20}
            src="/assets/images/icons/nav/logout.svg"
            color="#B42318"
          />
        }
        btnText="تسجيل الخروج"
      />
      <Button
        id="applications-button"
        aria-controls={open ? "applications-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        color="inherit"
        loading={isPending}
        style={{
          display: "flex",
          alignItems: "flex-start",
          height: "fit-content",
          textTransform: "none",
        }}
      >
        <MenuButton>
          <Avatar
            src={profile?.avatar?.url || ""}
            alt={profile?.name}
            style={{
              width: 48,
              height: 48,
              marginLeft: 5,
            }}
          >
            {profile?.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <Box textAlign="start">
            <Typography
              fontWeight={700}
              color="#161616"
              sx={{
                WebkitLineClamp: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                wordBreak: "break-word",
                whiteSpace: "pre-line",
              }}
            >
              {profile?.name}
            </Typography>
            <Typography
              variant="caption"
              color="#6c737f"
              sx={{
                WebkitLineClamp: 1,
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitBoxOrient: "vertical",
                wordBreak: "break-word",
                whiteSpace: "pre-line",
              }}
            >
              {profile?.job_title}
            </Typography>
          </Box>
        </MenuButton>
        <img
          style={{ marginTop: "5px", marginRight: "8px" }}
          src="/assets/images/icons/chevron-down.svg"
          alt=""
        />
      </Button>
      <Menu
        id="applications-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose()}
        slotProps={{
          root: {
            "aria-labelledby": "applications-button",
          },
          paper: {
            sx: { width: "241px" },
          },
        }}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
      >
        {accountActions.map(
          ({ label, path, icon, action, color = "#161616" }, index) => (
            <MenuItem
              key={label + index}
              {...(action === "logout"
                ? { onClick: menuClick(openLogout) }
                : { onClick: handleClose() })}
              {...(path ? { component: Link, to: path } : {})}
            >
              {icon && (
                <ListItemIcon sx={{ minWidth: "32px !important" }}>
                  <SvgColor
                    color={color}
                    src={`/assets/images/icons/${icon}`}
                  />
                </ListItemIcon>
              )}
              <ListItemText
                slotProps={{ primary: { color } }}
                primary={label}
              />
            </MenuItem>
          ),
        )}
      </Menu>
    </div>
  );
}
