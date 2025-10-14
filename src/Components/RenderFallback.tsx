import { Box, LinearProgress } from "@mui/material";

export default function RenderFallback() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="100vh"
      px={2}
    >
      <LinearProgress
        variant="indeterminate"
        sx={{ width: "100%", maxWidth: 320 }}
      />
    </Box>
  );
}
