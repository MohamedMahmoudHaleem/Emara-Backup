import { useAbilities } from "@/Contexts/AbilitiesContext";
import { getEmployeeStaticPagesSidebarService } from "@/services/content/employeeStaticPages";
import { getOfferingsSidebarService } from "@/services/offerings/employeeOfferings";
import { Box, List, ListItem, styled, Toolbar } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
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
  const { abilities } = useAbilities();

  const { data } = useQuery({
    queryFn: getOfferingsSidebarService,
    queryKey: ["get-offerings-sidebar"],
  });

  const { data: staticPages } = useQuery({
    queryFn: getEmployeeStaticPagesSidebarService,
    queryKey: ["get-static-pages-sidebar"],
  });

  return (
    <div style={{ height: "100dvh" }}>
      <Toolbar sx={{ py: 2, backgroundColor: "#14573A" }}>
        <img src="/assets/images/logo/logo-w.svg" alt="" />
      </Toolbar>
      <DrawerContainer>
        <List
          sx={{
            flexGrow: 1,
            overflow: "auto",
            pb: 0,

            "&::-webkit-scrollbar": {
              width: "6px",
              backgroundColor: "#fff",
              borderRadius: "4px",
              "&-thumb": {
                backgroundColor: "#14573ace",
                borderRadius: "2px",
              },
            },
          }}
        >
          {navData(abilities, data?.data, staticPages?.data).map((item) =>
            !item?.canView &&
            typeof item?.canView === "boolean" ? null : item?.children ? (
              <NavParentItem key={item.label} {...item} />
            ) : (
              <NavItem key={item.label} {...item} />
            ),
          )}
        </List>

        <List style={{ paddingTop: 0 }}>
          <ListItem style={{ paddingTop: 0 }}>
            <Box
              sx={{
                width: 1,
                maxWidth: "192px",
                height: "1px",
                backgroundColor: "rgba(255, 255, 255, 0.30)",
              }}
            />
          </ListItem>
          {navActions.map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </List>
      </DrawerContainer>
    </div>
  );
};

export default DrawerContent;
