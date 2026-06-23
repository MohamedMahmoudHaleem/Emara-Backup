import useHasPermission from "@/utils/hooks/useHasPermission";
import BreadCrumbs from "@Components/BreadCrumbs";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor";
import { Box, Card, CardActionArea, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const businessRoutes = [
  {
    label: "تسهيل",
    path: "facilitating-resources",
    icon: "/assets/images/icons/arrow-c.svg",
  },
  { label: "موارد", path: "", icon: "/assets/images/icons/arrow-c.svg" },
  {
    label: "الأرشفة",
    path: "archive",
    icon: "/assets/images/icons/archived.svg",
    permissionKey: "archives.view_any",
  },
  {
    label: "الدعم الفني",
    full_path: "/services/requests/technical-support",
    icon: "/assets/images/icons/headset.svg",
    permissionKey: "technical_support_requests.view_any",
  },
  {
    label: "الرسائل النصية",
    path: "text-messages",
    icon: "/assets/images/icons/chat.svg",
    permissionKey: "text_messages.view_any",
  },
];

export default function Business() {
  const hasPermission = useHasPermission();
  return (
    <div>
      <BreadCrumbs
        crumbs={[{ name: "الرئيسية", path: "/" }, { name: "الأعمال" }]}
      />

      <SectionTitle
        title="الأعمال"
        description="اكتشف أقسام الأعمال المختلفة مثل الأرشفة، الرسائل النصية، تسهيل الموارد، والدعم الفني"
        sx={{ my: 5 }}
      />

      <Grid container spacing={3}>
        {businessRoutes
          ?.filter((route) =>
            route?.permissionKey ? hasPermission(route?.permissionKey) : true,
          )
          ?.map((route) => (
            <Grid key={route.label} size={{ xs: 12, md: 6 }}>
              <Card
                elevation={0}
                sx={{ backgroundColor: "bg.secondary", borderRadius: "16px" }}
              >
                <CardActionArea
                  component={Link}
                  to={route.full_path ?? `/business/${route.path}`}
                  sx={{ p: 2 }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box
                      sx={{
                        borderRadius: "50%",
                        backgroundColor: "background.paper",
                        width: "48px",
                        height: "48px",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <SvgColor src={route.icon} color="#067647" width={24} />
                    </Box>
                    <Box sx={{ pt: 2, pl: 2 }}>
                      <img src="/assets/images/icons/arrow-nav.svg" alt="" />
                    </Box>
                  </Box>
                  <Typography mt={2.5} variant="h6" fontWeight={700}>
                    {route.label}
                  </Typography>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
      </Grid>
    </div>
  );
}
