import { Box, Grid } from "@mui/material";
import BreadCrumbs from "../../../Components/BreadCrumbs";
import CustomCard from "../../../Components/CustomCard";
import SectionTitle from "../../../Components/SectionTitle";
import Evidences from "./components/Evidences";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الأدلة",
    icon: "/assets/images/icons/calendar.svg",
    count: 30,
  },
  {
    id: 2,
    title: "المُضافة حديثًا",
    icon: "/assets/images/icons/timing.svg",
    count: 14,
  },
  {
    id: 3,
    title: "الأكثر استخدامًا",
    icon: "/assets/images/icons/clock.svg",
    count: 10,
  },
];
export default function EmirateEvidences() {
  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "نماذج الإمارة" },
            ]}
          />
        </Box>

        <SectionTitle
          title="نماذج الإمارة"
          description="جميع النماذج والطلبات الرسمية المعتمدة للمعاملات"
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {workCardData.map((item) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.id}>
              <CustomCard
                count={item.count}
                title={item.title}
                icon={item.icon}
                settings
              />
            </Grid>
          ))}
        </Grid>

        {/* --------------------------------------- */}
        <Evidences />
      </Box>
    </>
  );
}
