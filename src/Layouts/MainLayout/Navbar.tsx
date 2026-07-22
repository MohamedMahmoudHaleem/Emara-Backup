import { Box, IconButton, styled, Typography } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu";
import { getNavBarData } from "./navBarData";
import BreadCrumbs from "@/Components/BreadCrumbs";
import { useMemo } from "react";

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
        <IconButton
          style={{ margin: "0px 10px", width: "40px", height: "40px" }}
          component={Link}
          to="/notifications"
        >
          <img width={24} src="/assets/images/icons/bell.svg" alt="" />
        </IconButton>
        <AccountMenu />
      </AccountContainer>
    </NavbarContainer>
  );
}
