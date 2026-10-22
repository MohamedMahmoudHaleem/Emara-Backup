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
    permissionKey: "manager.news_articles.view_any",
    full_path: undefined,
  },
  {
    label: "البانرات",
    description: "",
    path: "banner-content",
    icon: "/assets/images/icons/manage/image.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.banners.view_any",
    full_path: undefined,
  },
  {
    label: "الأدلة الإرشادية",
    description: "إدارة ومتابعة الأدلة الإرشادية",
    path: "guidelines-content",
    icon: "/assets/images/icons/document.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.regulations.guidelines.view_any",
    full_path: undefined,
  },
  {
    label: "القرارات",
    description: "إدارة ومتابعة القرارات",
    path: "decisions-content",
    icon: "/assets/images/icons/document.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.regulations.decisions.view_any",
    full_path: undefined,
  },
  {
    label: "التعميمات",
    description: "إدارة ومتابعة التعميمات",
    path: "circulars-content",
    icon: "/assets/images/icons/document.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.regulations.circulars.view_any",
    full_path: undefined,
  },
  {
    label: "السياسات",
    description: "إدارة ومتابعة السياسات",
    path: "policies-content",
    icon: "/assets/images/icons/document.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.regulations.policies.view_any",
    full_path: undefined,
  },
  {
    label: "القواعد",
    description: "إدارة ومتابعة القواعد",
    path: "rules-content",
    icon: "/assets/images/icons/document.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.regulations.rules.view_any",
    full_path: undefined,
  },
  {
    label: "الصفحات الثابتة",
    description: "إدارة ومتابعة الصفحات الثابتة",
    path: "static-pages",
    icon: "/assets/images/icons/manage/layout.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.static_pages.view_any",
    full_path: undefined,
  },
  {
    label: "الأسئلة الشائعة",
    description: "إدارة ومتابعة الأسئلة الشائعة",
    path: "faq-content",
    icon: "/assets/images/icons/nav/question.svg",
    iconColor: "#067647 ",
    iconBgColor: "#F3FCF6",
    permissionKey: "manager.faqs.view_any",
    full_path: undefined,
  },
];

export default function Content() {
  const hasPermission = useHasPermission();

  return (
    <Grid container spacing={2.5}>
      {contentRoutes
        ?.filter((route) =>
          route?.permissionKey ? hasPermission(route?.permissionKey) : true,
        )
        ?.map((route) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }}>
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
          </Grid>
        ))}
    </Grid>
  );
}
