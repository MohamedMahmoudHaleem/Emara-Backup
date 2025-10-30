import DeleteDialogue from "@/Components/DeleteDialogue";
import { SvgColor } from "@/Components/SvgColor";
import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Toolbar,
} from "@mui/material";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navActions, navData } from "./navData";
import NavItem from "./NavItem";
import NavParentItem from "./NavParentItem";

const DrawerContainer = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexDirection: "column",
  padding: theme.spacing(0, 1),
  height: "calc(100% - 72px)",
}));

const DrawerContent = () => {
  const nav = useNavigate();
  const [logoutOpen, setOpenLogout] = useState(false);
  const openLogout = () => setOpenLogout(true);
  const closeLogout = () => setOpenLogout(false);

  const logout = () => {
    localStorage.removeItem("token");
    nav("/login");
    closeLogout();
  };

  return (
    <div style={{ height: "100dvh" }}>
      <DeleteDialogue
        title="تسجيل الخروج"
        subtitle="هل أنت متأكد من رغبتك في تسجيل الخروج من الحساب؟ يُمكنك تسجيل الدخول مرة أخرى في أي وقت"
        open={logoutOpen}
        close={closeLogout}
        onDelete={logout}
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

export default DrawerContent;
