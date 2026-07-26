import { Box, CircularProgress, SxProps } from "@mui/material";

type Props = { sx?: SxProps; size?: number };

export default function Loader({ sx, size }: Props) {
  return (
    <Box
      sx={{ height: 1, width: 1, display: "grid", placeItems: "center", ...sx }}
    >
      <CircularProgress size={size} />
    </Box>
  );
}
