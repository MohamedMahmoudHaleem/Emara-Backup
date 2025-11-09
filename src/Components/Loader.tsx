import { Box, CircularProgress, SxProps } from "@mui/material";

type Props = { sx?: SxProps };

export default function Loader({ sx }: Props) {
  return (
    <Box
      sx={{ height: 1, width: 1, display: "grid", placeItems: "center", ...sx }}
    >
      <CircularProgress />
    </Box>
  );
}
