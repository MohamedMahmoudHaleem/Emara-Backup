import { Box, Container, Grid } from "@mui/material";
import React from "react";

type Props = { children: React.ReactNode };

export default function AuthLayout({ children }: Props) {
  return (
    <Grid container minHeight="100dvh">
      <Grid
        size={{ xs: 0, md: 7, xl: 6 }}
        sx={{ display: { xs: "none", md: "initial" }, overflow: "hidden" }}
      >
        <Box
          sx={{
            width: 1,
            height: 1,
            backgroundImage: `url(/assets/images/auth/auth-bg.png)`,
            backgroundPosition: "top right",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 5, xl: 6 }}>
        <Container>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              height: 1,
              flexGrow: 1,
              minHeight: "100dvh",
              width: 1,
            }}
          >
            {children}
          </Box>
        </Container>
      </Grid>
    </Grid>
  );
}
