import Tooltip from "@mui/material/Tooltip";

export default function CustomToolTip({ children }: any) {
  return (
    <Tooltip title="Add" arrow>
      {children}
    </Tooltip>
  );
}
