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
        color="transparent"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${drawerWidth}px)` },
          pt: 2.5,
          backgroundColor: "#F9FAFB",
        }}
      >
        <Toolbar disableGutters>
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
              backgroundColor: "#074D31",
            },
          }}
          slotProps={{
            root: {
              keepMounted: true,
            },
          }}
        >
          <DrawerContent />
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: "none", md: "block" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: drawerWidth,
              border: "none",
              backgroundColor: "#074D31",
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
          backgroundColor: "#F9FAFB",
          pt: 5.5,
        }}
      >
        <Toolbar />

        <Container
          style={{
            position: "relative",
            paddingBottom: "48px",
            minHeight: "calc(100dvh - 150px)",
            paddingTop: "32px",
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
            variant="body2"
          >
            جميع الحقوق محفوظة © إمارة المنطقة الشرقية 2025
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
