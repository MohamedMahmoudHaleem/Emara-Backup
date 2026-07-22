import { List, styled, Toolbar } from "@mui/material";
import { navData } from "./navData";
import NavItem from "./NavItem";
import NavParentItem from "./NavParentItem";
import { useAbilities } from "@/Contexts/AbilitiesContext";

const DrawerContainer = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexDirection: "column",
  padding: theme.spacing(0, 1),
  height: "calc(100% - 72px)",
}));

const DrawerContent = () => {
  const { abilities } = useAbilities();

  return (
    <div style={{ height: "100dvh" }}>
      <Toolbar sx={{ py: 2, backgroundColor: "#14573A" }}>
        <img src="/assets/images/logo/logo-w.svg" alt="" />
      </Toolbar>
      <DrawerContainer>
        <List>
          {navData(abilities).map((item) =>
            !item?.canView &&
            typeof item?.canView === "boolean" ? null : item?.children ? (
              <NavParentItem key={item.label} {...item} />
            ) : (
              <NavItem key={item.label} {...item} />
            ),
          )}
        </List>
      </DrawerContainer>
    </div>
  );
};

export default DrawerContent;
