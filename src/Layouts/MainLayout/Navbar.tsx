import BreadCrumbs from "@/Components/BreadCrumbs";
import { getEmployeeStaticPagesSidebarService } from "@/services/content/employeeStaticPages";
import { getOfferingsSidebarService } from "@/services/offerings/employeeOfferings";
import usePageVisit from "@/utils/hooks/usePageVisit";
import { Box, Container, IconButton, styled, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import AccountMenu from "./AccountMenu";
import { getNavBarData } from "./navBarData";
import NotificationsButton from "./NotificationsButton";

type Props = { handleDrawerToggle: () => void };

const NavbarContainer = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  padding: theme.spacing(1.5, 2),
  width: "100%",
  backgroundColor: "#fff",
  borderRadius: "16px",
}));

const AccountContainer = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
}));

export default function Navbar({ handleDrawerToggle }: Props) {
  const location = useLocation();

  const { data } = useQuery({
    queryFn: getOfferingsSidebarService,
    queryKey: ["get-offerings-sidebar"],
  });

  const { data: staticPages } = useQuery({
    queryFn: getEmployeeStaticPagesSidebarService,
    queryKey: ["get-static-pages-sidebar"],
  });

  const pageData = useMemo(
    () => getNavBarData(location, data?.data, staticPages?.data),
    [location, data?.data, staticPages?.data],
  );

  // for the most visited pages
  usePageVisit(pageData?.label);

  return (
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

          {pageData && (
            <Box>
              <Typography mb={1.5} fontWeight={700} variant="h5">
                {pageData?.label}
              </Typography>
              <BreadCrumbs crumbs={pageData?.crumbs} />
            </Box>
          )}
        </Box>

        <AccountContainer>
          <NotificationsButton />
          <AccountMenu />
        </AccountContainer>
      </NavbarContainer>
    </Container>
  );
}
