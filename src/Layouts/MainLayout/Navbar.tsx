import BreadCrumbs from "@/Components/BreadCrumbs";
import { Box, Container, IconButton, styled, Typography } from "@mui/material";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu";
import { getNavBarData } from "./navBarData";
import NotificationsButton from "./NotificationsButton";

type Props = { handleDrawerToggle: () => void };

const NavbarContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(1.5, 2),
  width: "100%",
  backgroundColor: "#fff",
  borderRadius: "16px",
}));

const AccountContainer = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
}));

export default function Navbar({ handleDrawerToggle }: Props) {
  const location = useLocation();
  const pageData = useMemo(() => getNavBarData(location), [location]);

  return (
    <Container>
      <NavbarContainer>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 1, display: { md: "none" } }}
            size="small"
          >
            <img width={22} src="/assets/images/icons/menu.svg" alt="" />
          </IconButton>

          {pageData && (
            <Box>
              <Typography mb={1.5} fontWeight={700} variant="h5">
                {pageData?.label}
              </Typography>
              <BreadCrumbs crumbs={pageData?.crumbs} />
            </Box>
          )}
        </Box>

        <AccountContainer>
          <NotificationsButton />
          <AccountMenu />
        </AccountContainer>
      </NavbarContainer>
    </Container>
  );
}
