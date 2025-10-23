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
  }[];
  btnSx?: SxProps;
};

export default function SettingsButton({ menuItems, btnSx }: Props) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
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
          paper: {
            sx: {
              border: "1px solid #D2D6DB",
              borderRadius: "8px",
              boxShadow: "0px 24px 48px -12px #1018282E",
              minWidth: "170px",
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
        {menuItems?.map(({ label, onClick, icon, color }) => (
          <MenuItem onClick={() => handleClose(onClick)()} key={label}>
            {icon && <SvgColor src={icon} color={color} width={24} />}
            <Typography mr="8px" color={color}>
              {label}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
