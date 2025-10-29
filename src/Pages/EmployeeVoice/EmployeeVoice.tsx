import { Box, Button, Grid } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import CustomTabs from "../../Components/CusotmTabs";
import CustomCard from "../../Components/CustomCard";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor";
import Complains from "./components/Complain/Complain";
import Inquiries from "./components/Inquiries/Inquiries";
import Suggestions from "./components/Suggestions/Suggestions";

const myTabs = [
  { label: "الشكاوي", content: <Complains /> },
  { label: "الإقتراحات و المبادرات", content: <Inquiries /> },
  { label: "الإستفسارات", content: <Suggestions /> },
];
const employeeVoiceData = [
  {
    id: "1",
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    count: 100,
  },
  {
    id: "2",
    title: "شكوي ",
    icon: "/assets/images/icons/complain.svg",
    count: 20,
  },
  {
    id: "3",
    title: "اقتراح و مبادرة",
    icon: "/assets/images/icons/idea.svg",
    count: 30,
  },
  {
    id: "4",
    title: "استفسار",
    icon: "/assets/images/icons/nav/question.svg",
    count: 15,
  },
];

export default function EmployeeVoice() {
  return (
    <div>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "صوت الموظف" },
          ]}
        />
      </Box>
      <SectionTitle
        title="صوت الموظف"
        description="شاركنا آرائك ومقترحاتك واستفساراتك لتحسين بيئة العمل "
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={() => {}}
          >
            طلب دعم فني جديد
          </Button>
        }
      />
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {employeeVoiceData.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
            <CustomCard
              count={item.count}
              title={item.title}
              icon={item.icon}
              settings
            />
          </Grid>
        ))}
      </Grid>
      <CustomTabs tabs={myTabs} />
    </div>
  );
}
