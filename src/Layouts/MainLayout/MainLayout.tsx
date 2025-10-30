import {
  AppBar,
  Box,
  Container,
  CssBaseline,
  Drawer,
  Toolbar,
  Typography,
} from "@mui/material";
import React from "react";
import DrawerContent from "./DrawerContent";
import Navbar from "./Navbar";

const drawerWidth = 256;

type Props = { children: React.ReactNode };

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
          width: { md: `calc(100% - ${drawerWidth}px)` },
          mr: { md: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <Navbar handleDrawerToggle={handleDrawerToggle} />
        </Toolbar>
      </AppBar>

      <Box
        component="nav"
        sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}
        aria-label="mailbox folders"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
          sx={{
            display: { xs: "block", md: "none" },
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
          <DrawerContent />
        </Drawer>
        <Drawer
          variant="permanent"
          anchor="right"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              border: "none",
            },
          }}
          open
        >
          <DrawerContent />
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: 3,
          width: { md: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />

        <Container
          style={{
            position: "relative",
            paddingBottom: "48px",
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
