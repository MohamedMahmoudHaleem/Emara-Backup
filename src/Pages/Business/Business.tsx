import useHasPermission from "@/utils/hooks/useHasPermission";
import BreadCrumbs from "@Components/BreadCrumbs";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor";
import { Box, Card, CardActionArea, Grid, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const businessRoutes = [
  {
    label: "منصّة تسهيل",
    description: "البوابة الإلكترونية لتقديم ومتابعة المعاملات الخدمية للإمارة",
    path: "",
    icon: "/assets/images/icons/arrow-c.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    grid: 6,
  },
  {
    label: "منصّة موارد",
    description: "البوابة الإلكترونية لمتابعة وإدارة طلباتك إلكترونيًا",
    path: "",
    icon: "/assets/images/icons/arrow-c.svg",
    iconColor: "#067647",
    iconBgColor: "#F3FCF6",
    grid: 6,
  },
  {
    label: "الأرشفة",
    description: "إدارة وأرشفة الوثائق الرّسميّة للإمارة",
    path: "archive",
    icon: "/assets/images/icons/archived.svg",
    permissionKey: "archives.view_any",
    iconColor: "#161616",
    iconBgColor: "#F9FAFB",
  },
  {
    label: "الدعم الفني",
    description: "تقديم ومتابعة طلبات الدعم الفني",
    full_path: "/services/requests/technical-support",
    icon: "/assets/images/icons/headset.svg",
    permissionKey: "technical_support_requests.view_any",
    iconColor: "#175CD3",
    iconBgColor: "#EFF8FF",
  },
  {
    label: "الرسائل النصّية",
    description: "قراءة ومتابعة الرسائل النصّية المُستلمة",
    path: "text-messages",
    icon: "/assets/images/icons/chat.svg",
    permissionKey: "text_messages.view_any",
    iconColor: "#B54708",
    iconBgColor: "#FFFAEB",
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
            <Grid key={route.label} size={{ xs: 12, md: route.grid ?? 4 }}>
              <Card
                elevation={0}
                sx={{ backgroundColor: "#FFFFFF", borderRadius: "16px" }}
              >
                <CardActionArea
                  component={Link}
                  to={route.full_path ?? `/business/${route.path}`}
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
            </Grid>
          ))}
      </Grid>
    </div>
  );
}
