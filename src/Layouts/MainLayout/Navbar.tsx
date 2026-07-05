import { Box, Container, IconButton, styled } from "@mui/material";
import { Link } from "react-router-dom";
import AccountMenu from "./AccountMenu";
import NavSearch from "./NavSearch";

type Props = { handleDrawerToggle: () => void };

const NavbarContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(0.5, 0),
  width: "100%",
}));

const AccountContainer = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
}));

export default function Navbar({ handleDrawerToggle }: Props) {
  return (
    <>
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

            <NavSearch />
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
      </Container>
    </>
  );
}
