import styled from "@emotion/styled";
import { Avatar, Button, Menu, MenuItem, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const MenuButton = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
}));

const profile = {
  name: "خالد الشمري",
  image: "/assets/images/Image.svg",
  position: "مدير",
};

export default function AccountMenu() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (href?: string) => () => {
    if (href) navigate(href);
    setAnchorEl(null);
  };
  return (
    <div>
      <Button
        id="applications-button"
        aria-controls={open ? "applications-menu" : undefined}
        aria-haspopup="true"
        aria-expanded={open ? "true" : undefined}
        onClick={handleClick}
        color="inherit"
        style={{
          display: "flex",
          alignItems: "flex-start",
          height: "fit-content",
        }}
      >
        <MenuButton>
          <Avatar
            src={profile?.image || ""}
            alt={profile?.name}
            style={{
              width: 48,
              height: 48,
              marginLeft: 5,
              border: "2px solid #E5E7EB",
            }}
          >
            {profile?.name?.charAt(0)?.toUpperCase()}
          </Avatar>
          <div>
            <Typography fontWeight={700}>{profile?.name}</Typography>
            <Typography variant="caption" color="textSecondary">
              {profile?.position}
            </Typography>
          </div>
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
        <MenuItem onClick={handleClose("/")}>Profile</MenuItem>
      </Menu>
    </div>
  );
}
