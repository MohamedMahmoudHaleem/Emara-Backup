import {
  Box,
  Container,
  IconButton,
  InputAdornment,
  OutlinedInput,
  styled,
} from "@mui/material";
import { SvgColor } from "../../Components/SvgColor/SvgColor";
import AccountMenu from "./AccountMenu";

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
              sx={{ ml: 1, display: { md: "none" } }}
              size="small"
            >
              <img width={22} src="/assets/images/icons/menu.svg" alt="" />
            </IconButton>

            <OutlinedInput
              placeholder="بحث"
              startAdornment={
                <InputAdornment position="start">
                  <img src="/assets/images/icons/search.svg" alt="" />
                </InputAdornment>
              }
            />
          </Box>

          <AccountContainer>
            <IconButton>
              <SvgColor
                width={24}
                src="/assets/images/icons/mail.svg"
                color="#000"
              />
            </IconButton>
            <IconButton style={{ margin: "0px 10px" }}>
              <img width={24} src="/assets/images/icons/bell.svg" alt="" />
            </IconButton>
            <AccountMenu />
          </AccountContainer>
        </NavbarContainer>
      </Container>
    </>
  );
}
