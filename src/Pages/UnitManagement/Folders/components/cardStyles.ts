import { SxProps } from "@mui/material";

export const cardSx: SxProps = {
  bgcolor: "#fff",
  p: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "1.2rem",
  borderRadius: "16px",
  height: 1,
};

export const cardIconSx: SxProps = {
  width: 40,
  height: 40,
  borderRadius: "50%",
  backgroundColor: "#ECFDF3",
  display: "grid",
  placeItems: "center",
};

export const chipSx = {
  fontSize: "12px",
  fontWeight: "500",
  display: "flex",
  alignItems: "center",
  gap: ".25rem",
  border: "solid 1px",
  borderRadius: "4px",
  p: "2px 6px",
};

export const blueChipSx = {
  ...chipSx,
  color: "#1849A9",
  backgroundColor: "#EFF8FF",
  borderColor: "#B2DDFF",
};

export const greyChipSx = {
  ...chipSx,
  color: "#1F2A37",
  backgroundColor: "#F9FAFB",
  borderColor: "#E5E7EB",
};
