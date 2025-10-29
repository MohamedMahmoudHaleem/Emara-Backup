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
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DeleteDialogue from "../../Components/DeleteDialogue";
import { SvgColor } from "../../Components/SvgColor";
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

const DrawerContent = () => {
  const [logoutOpen, setOpenLogout] = useState(false);
  const openLogout = () => setOpenLogout(true);
  const closeLogout = () => setOpenLogout(false);

  return (
    <div style={{ height: "100dvh" }}>
      <DeleteDialogue
        title="تسجيل الخروج"
        subtitle="هل أنت متأكد من رغبتك في تسجيل الخروج من الحساب؟ يُمكنك تسجيل الدخول مرة أخرى في أي وقت"
        open={logoutOpen}
        close={closeLogout}
        onDelete={closeLogout}
        icon={
          <SvgColor
            width={20}
            src="/assets/images/icons/nav/logout.svg"
            color="#B42318"
          />
        }
        btnText="تسجيل الخروج"
      />
      <Toolbar>
        <img src="/assets/images/logo/logo.svg" alt="" />
      </Toolbar>
      <DrawerContainer>
        <List>
          {navData.map((item) =>
            item?.children ? (
              <NavParentItem key={item.label} {...item} />
            ) : (
              <NavItem key={item.label} {...item} />
            )
          )}
        </List>

        <div>
          <Divider flexItem variant="middle" style={{ marginInline: "25px" }} />

          <List>
            {navActions.map(({ label, path, icon, onClick }, index) => (
              <ListItem key={label + index} disablePadding>
                <ListItemButton
                  {...(onClick ? { onClick: onClick(openLogout) } : {})}
                  {...(path ? { component: Link, to: path } : {})}
                >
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
};

export default function MainLayout({ children }: Props) {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
    const l = useLocation();
    console.log("====================================");
    console.log(l.pathname);
    console.log("====================================");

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
