import { CardActionArea, Grid, IconButton, Typography } from "@mui/material";

import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";

import { SvgColor } from "@/Components/SvgColor";
import useHasPermission from "@/utils/hooks/useHasPermission";
import { Link } from "react-router-dom";

const pages = [
  {
    label: "الشكاوي",
    url: "/services/other-services/employee-voice/complain",
    permissionKey: "complaints.view_any",
    desc: "تقديم ومتابعة طلبات الشكاوى",
    icon: "/assets/images/icons/complain.svg",
    iconColor: "#B42318",
    iconBgColor: "#FEF3F2",
  },
  {
    label: "الإقتراحات و المبادرات",
    url: "/services/other-services/employee-voice/suggestions",
    permissionKey: "suggestions.view_any",
    desc: "تقديم ومتابعة طلبات الإقتراحات و المبادرات",
    icon: "/assets/images/icons/idea.svg",
    iconColor: "#B54708",
    iconBgColor: "#FFFAEB",
  },
  {
    label: "الإستفسارات",
    url: "/services/other-services/employee-voice/inquiries",
    permissionKey: "inquiries.view_any",
    desc: "تقديم ومتابعة طلبات الإستفسارات",
    icon: "/assets/images/icons/nav/question.svg",
    iconColor: "#175CD3",
    iconBgColor: "#EFF8FF",
  },
];

export default function EmployeeVoice() {
  const hasPermission = useHasPermission();

  return (
    <div>
      <SectionTitle title="شارك معنا مقترحاتك واستفساراتك لتحسين بيئة العمل" />

      <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
        {pages
          ?.filter((tab) => hasPermission(tab.permissionKey) !== false)
          .map((page) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={page.label}>
              <CardActionArea
                sx={{ p: 0, borderRadius: "8px" }}
                component={Link}
                to={page?.url}
              >
                <CustomCard
                  icon={page.icon}
                  iconColor={page.iconColor}
                  iconBgColor={page.iconBgColor}
                >
                  <Typography variant="h6">{page.label}</Typography>
                  <Typography variant="body2" sx={{ marginBlock: 2 }}>
                    {page.desc}
                  </Typography>
                  <IconButton sx={{ alignSelf: "end" }}>
                    <SvgColor
                      src="/assets/images/icons/open.svg"
                      width={12}
                      color="#161616"
                    />
                  </IconButton>
                </CustomCard>
              </CardActionArea>
            </Grid>
          ))}
      </Grid>
    </div>
  );
}
