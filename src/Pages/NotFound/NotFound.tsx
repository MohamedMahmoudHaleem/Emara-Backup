import { Box, Button, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export function NotFound() {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100dvh"
      width="100%"
      textAlign="center"
      px={2}
    >
      <Typography variant="h4" gutterBottom>
        Sorry, page not found!
      </Typography>

      <Typography color="text.secondary" maxWidth={480}>
        Sorry, we couldn’t find the page you’re looking for. Perhaps you’ve
        mistyped the URL? Be sure to check your spelling.
      </Typography>

      <Box
        component="img"
        src="/assets/illustrations/illustration-404.svg"
        alt="404 Illustration"
        sx={{
          width: 320,
          height: "auto",
          my: { xs: 5, sm: 10 },
        }}
      />

      <Button component={RouterLink} to="/" size="large" variant="contained">
        Go to home
      </Button>
    </Box>
  );
}
