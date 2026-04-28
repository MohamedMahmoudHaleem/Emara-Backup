import {
  IconButton,
  Menu,
  MenuItem,
  type SxProps,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { SvgColor } from "./SvgColor/SvgColor";

type Props = {
  menuItems: {
    label: string;
    onClick?: () => void;
    icon?: string;
    color?: string;
    loading?: boolean;
  }[];
  btnSx?: SxProps;
  disabled?: boolean;
};

export default function SettingsButton({ menuItems, btnSx }: Props) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    event.preventDefault();
    setAnchorEl(event.currentTarget);
  };
  const handleClose = (onClick?: () => void) => () => {
    if (onClick) onClick();
    setAnchorEl(null);
  };
  return (
    <>
      <IconButton sx={btnSx} onClick={handleClick}>
        <img
          src="/assets/images/icons/drop.svg"
          style={{ width: "16px", height: "16px" }}
          alt=""
        />
      </IconButton>

      <Menu
        id="applications-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose()}
        slotProps={{
          root: {
            "aria-labelledby": "applications-button",
          },
          backdrop: {
            onClick: (e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose();
            },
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
        {menuItems?.map(({ label, onClick, icon, color, loading }) => (
          <MenuItem
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleClose(onClick)();
            }}
            key={label}
            disabled={loading}
          >
            {icon && <SvgColor src={icon} color={color} width={24} />}
            <Typography ml="8px" color={color}>
              {label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
