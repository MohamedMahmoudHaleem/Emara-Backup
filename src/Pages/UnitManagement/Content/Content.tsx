import { SvgColor } from "@/Components/SvgColor";
import useHasPermission from "@/utils/hooks/useHasPermission";
import { Box, Card, CardActionArea, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const contentRoutes = [
  {
    label: "يومية الإمارة",
    description: "",
    path: "news-content",
    icon: "/assets/images/icons/news.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: undefined,
    full_path: undefined,
  },
];

export default function Content() {
  const hasPermission = useHasPermission();

  return (
    <Grid container>
      <Grid size={{ xs: 12, sm: 6, md: 4 }}>
        {contentRoutes
          ?.filter((route) =>
            route?.permissionKey ? hasPermission(route?.permissionKey) : true,
          )
          ?.map((route) => (
            <Card
              elevation={0}
              sx={{ backgroundColor: "#FFFFFF", borderRadius: "16px" }}
            >
              <CardActionArea
                component={Link}
                to={route.full_path ?? `/unit-management/content/${route.path}`}
                sx={{ p: 2 }}
              >
                <Box
                  sx={{
                    borderRadius: "50%",
                    backgroundColor: route?.iconBgColor,
                    width: "48px",
                    height: "48px",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <SvgColor
                    src={route.icon}
                    color={route?.iconColor}
                    width={24}
                  />
                </Box>
                <Typography
                  mt={3}
                  variant="h6"
                  fontWeight={700}
                  color="#1F2A37"
                >
                  {route.label}
                </Typography>

                <Typography mt={1} mb={3} color="#1F2A37">
                  {route.description}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    width: 1,
                  }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <img src="/assets/images/icons/arrow-nav.svg" alt="" />
                  </Box>
                </Box>
              </CardActionArea>
            </Card>
          ))}
      </Grid>
    </Grid>
  );
}
