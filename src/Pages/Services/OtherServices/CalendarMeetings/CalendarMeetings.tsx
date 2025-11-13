import { Box, Button, Grid, Typography } from "@mui/material";
import { useCallback, useState } from "react";
import AnnualCalendar from "./components/AnnualCalendar";
import Meetings from "./components/Meetings";
import NewSocialAddition from "./components/NewSocialAddition";
import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import CustomCard from "@/Components/CustomCard";
import { useQuery } from "@tanstack/react-query";
import { getMeetingsService } from "@/services/meetings";

export default function CalendarMeetings() {
    const [newVacation, setAddNewVacation] = useState(false);
  const [editMeeting, setEditMeeting] = useState<any>(null);
  const closeAddNewVacation = useCallback(() => { setAddNewVacation(false); setEditMeeting(null); }, []);
  const openAddNewVacation = useCallback(() => setAddNewVacation(true), []);


  const { data, isLoading } = useQuery({
    queryFn: async () => getMeetingsService(),
    queryKey: ["get-meetings"],
  });

  console.log("data....",data);
  

  const counts = data?.data?.counts || {};
  const meetings = data?.data?.meetings || [];
  const scheduled = data?.data?.scheduled || [];

  const workCardData = [
    {
      id: 1,
      title: "إجمالي الاجتماعات",
      icon: "/assets/images/icons/calendar.svg",
      count: counts.total ?? 0,
    },
    {
      id: 2,
      title: "الاجتماعات القادمة",
      icon: "/assets/images/icons/timing.svg",
      count: counts.upcoming ?? 0,
    },
    {
      id: 3,
      title: "الاجتماعات المكتملة",
      icon: "/assets/images/icons/clock.svg",
      count: counts.completed ?? 0,
    },
    {
      id: 4,
      title: "الاجتماعات الملغية",
      icon: "/assets/images/icons/reject.svg",
      count: counts.canceled ?? 0,
    },
  ];

  if (isLoading) {
    return <Typography>جاري تحميل البيانات...</Typography>;
  }
  const openEditMeetingForm = (meeting: any) => {
  setEditMeeting(meeting); 
  setAddNewVacation(true); 
};


  return (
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

  <NewSocialAddition 
        open={newVacation || !!editMeeting} 
        onClose={closeAddNewVacation} 
        meetingData={editMeeting} 
      />
      <AnnualCalendar scheduled={scheduled} />
<Meetings meetings={meetings} setEditMeeting={openEditMeetingForm} />
    </Box>
  );
}
