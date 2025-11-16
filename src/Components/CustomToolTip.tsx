import Tooltip from "@mui/material/Tooltip";

export default function CustomToolTip({ children, title }: any) {
  return (
    <Tooltip
      title={title}
      arrow
      slotProps={{
        tooltip: {
          sx: {
            fontSize: "12px",
            backgroundColor: "#1F2A37",
            width: "fit-content",
          },
        },
        arrow: {
          sx: {
            color: "#1F2A37",
          },
        },
      }}
    >
      {children}
    </Tooltip>
  );
}
