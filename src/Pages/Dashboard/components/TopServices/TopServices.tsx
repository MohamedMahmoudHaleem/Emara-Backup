import CustomCard from "@/Components/CustomCard";
import { SvgColor } from "@/Components/SvgColor";
import { Grid, IconButton, Typography } from "@mui/material";

const servicesData = [
  {
    id: 1,

    icon: "/assets/images/icons/calendar.svg",
    title: "التقويم و الاجتماعات",
    des: "إدارة المواعيد و الاجتماعات الخاصة بك",
  },
  {
    id: 2,
    icon: "/assets/images/icons/airplane.svg",
    title: "الأجازات",
    des: "تقديم و متابعة طلبات الاجازات",
  },
  {
    id: 3,
    icon: "/assets/images/icons/list.svg",
    title: "المهام",
    des: "إنشاء و متابعة المهام",
  },
  {
    id: 4,
    icon: "/assets/images/icons/offers.svg",
    title: "العروض",
    des: "تفقد العروض و الخصومات الحصرية",
  },
];

export default function TopServices() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      {servicesData.map((item) => (
        <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
          <CustomCard icon={item.icon}>
            <Typography variant="h6">{item.title}</Typography>
            <Typography variant="body2" sx={{ marginBlock: 2 }}>
              {item.des}
            </Typography>
            <IconButton sx={{ alignSelf: "end" }}>
              <SvgColor
                src="/assets/images/icons/open.svg"
                width={12}
                color="#1B8354"
              />
            </IconButton>
          </CustomCard>
        </Grid>
      ))}
    </Grid>
  );
}
