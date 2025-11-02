import { List, styled, Toolbar } from "@mui/material";
import { navData } from "./navData";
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
  return (
    <div style={{ height: "100dvh" }}>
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
      </DrawerContainer>
    </div>
  );
};

export default DrawerContent;
