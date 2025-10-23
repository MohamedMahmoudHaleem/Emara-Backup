import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Toolbar,
  Typography,
} from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { navActions, navData } from "./navData";
import NavItem from "./NavItem";
import NavParentItem from "./NavParentItem";

const drawerWidth = 256;

const DrawerContainer = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexDirection: "column",
  padding: theme.spacing(0, 1),
  height: "calc(100% - 72px)",
}));

type Props = { children: React.ReactNode };

const drawer = (
  <div style={{ height: "100dvh" }}>
    <Toolbar>
      <img src="/assets/images/logo/logo.svg" alt="" />
    </Toolbar>
    <DrawerContainer>
      <List>
        {navData.map((item) =>
          item?.children ? <NavParentItem {...item} /> : <NavItem {...item} />
        )}
      </List>

      <div>
        <Divider flexItem variant="middle" style={{ marginInline: "25px" }} />

        <List>
          {navActions.map(({ label, path, icon }, index) => (
            <ListItem key={label + index} disablePadding>
              <ListItemButton {...(path ? { component: Link, to: path } : {})}>
                {icon && (
                  <ListItemIcon sx={{ minWidth: "24px" }}>
                    <img src={`/assets/images/icons/${icon}`} alt="" />
                  </ListItemIcon>
                )}
                <ListItemText
                  slotProps={{
                    primary: { variant: "subtitle2", fontWeight: 600 },
                  }}
                  primary={label}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </div>
    </DrawerContainer>
  </div>
);

export default function MainLayout({ children }: Props) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        color="inherit"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          mr: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <Navbar handleDrawerToggle={handleDrawerToggle} />
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: "block", sm: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
            },
          }}
          slotProps={{
            root: {
              keepMounted: true,
            },
            transition: {
              direction: "left",
            },
          }}
          anchor="right"
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          anchor="right"
          sx={{
            display: { xs: "none", sm: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              border: "none",
            },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />

        <Container
          style={{
            marginTop: "24px",
            position: "relative",
            paddingBottom: "34px",
            minHeight: "calc(100dvh - 150px)",
          }}
        >
          {children}

          <Typography
            component="p"
            sx={{
              position: "absolute",
              bottom: 0,
              backgroundColor: "#fff",
            }}
            fontWeight={700}
            variant="caption"
          >
            جميع الحقوق محفوظة © إمارة المنطقة الشرقية 2025
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
