import {
  Box,
  ListItem,
  ListItemButton,
  ListItemText,
  styled,
} from "@mui/material";

type Props = {
  permission: { label: string; permissions: { id: number; name: string }[] };
  selected: boolean;
  onClick: () => void;
};

export const SelectIndicator = styled(Box)(() => ({
  width: "3px",
  height: "24px",
  borderRadius: "9999px",
  position: "absolute",
  left: 0,
  backgroundColor: "#1B8354",
  zIndex: 2,
}));

export default function PermissionTab({
  permission,
  selected,
  onClick,
}: Props) {
  return (
    <ListItem
      key={permission?.label}
      disablePadding
      sx={{ position: "relative" }}
    >
      <ListItemButton onClick={onClick}>
        {selected && <SelectIndicator />}
        <ListItemText
          slotProps={{
            primary: { variant: "subtitle2", fontWeight: 600 },
          }}
          primary={permission?.label}
        />
      </ListItemButton>
    </ListItem>
  );
}
