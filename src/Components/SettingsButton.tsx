import { IconButton, Menu, MenuItem, type SxProps } from "@mui/material";
import { useState } from "react";

type Props = {
  menuItems: { label: string; onClick?: () => void }[];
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
        {menuItems?.map((item) => (
          <MenuItem onClick={() => handleClose(item?.onClick)()}>
            {item.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
