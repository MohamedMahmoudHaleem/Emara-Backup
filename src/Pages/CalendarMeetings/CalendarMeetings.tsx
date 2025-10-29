import { Box, Button, Grid } from "@mui/material";
import BreadCrumbs from "../../Components/BreadCrumbs";
import SectionTitle from "../../Components/SectionTitle";
import { SvgColor } from "../../Components/SvgColor";
import CustomCard from "../../Components/CustomCard";

import { useCallback, useState } from "react";
import NewSocialAddition from "./components/NewSocialAddition";
import AnnualCalendar from "./components/AnnualCalendar";
import Meetings from "./components/Meetings";

const workCardData = [
  {
    id: 1,
    title: "إجمالي الاجتماعات",
    icon: "/assets/images/icons/calendar.svg",
    count: 24,
  },
  {
    id: 2,
    title: "الاجتماعات القادمة",
    icon: "/assets/images/icons/timing.svg",
    count: 7,
  },
  {
    id: 3,
    title: "الاجتماعات المكتملة",
    icon: "/assets/images/icons/clock.svg",
    count: 15,
  },
  {
    id: 4,
    title: "الاجتماعات الملغية",
    icon: "/assets/images/icons/reject.svg",
    count: 2,
  },
];
export default function CalendarMeetings() {
  const [newVacation, setAddNewVacation] = useState(false);
  const closeAddNewVacation = useCallback(() => setAddNewVacation(false), []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);

  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "التقويم و الإجتماعات" },
            ]}
          />
        </Box>

        <SectionTitle
          title="التقويم و الإجتماعات"
          description="إدارة المواعيد والاجتماعات الخاصة بك"
          button={
            <Button
              onClick={openAddNewVacation}
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
            >
              اضافة اجتماع جديد
            </Button>
          }
        />
        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {workCardData.map((item) => (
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
        <NewSocialAddition open={newVacation} onClose={closeAddNewVacation} />

        {/* --------------------------------------- */}
        <AnnualCalendar />
        {/* --------------------------------------- */}
        <Meetings />
      </Box>
    </>
  );
}
