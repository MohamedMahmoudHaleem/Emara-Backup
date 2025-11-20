import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import { getMeetingsService } from "@/services/meetings";
import { Box, Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import AnnualCalendar from "./components/AnnualCalendar";
import CreateMeetingModal from "./components/MeetingForms/CreateMeetingModal";
import ShowMeetingModal from "./components/MeetingForms/ShowMeeting/ShowMeetingModal";
import Meetings from "./components/Meetings";
import { Meeting } from "./components/types/meeting";
import { formatFilters } from "@/utils/helpers/formatFilters";

interface MeetingsResponse {
  counts: Record<string, number>;
  meetings: Meeting[];
  scheduled: any[];
}

interface MeetingModalState {
  open: boolean;
  meeting?: Meeting;
  isEditing?: boolean;
}

const meetingsCount = {
  total: {
    title: "إجمالي الاجتماعات",
    icon: "/assets/images/icons/calendar.svg",
  },
  upcoming: {
    title: "الاجتماعات القادمة",
    icon: "/assets/images/icons/timing.svg",
  },
  completed: {
    title: "الاجتماعات المكتملة",
    icon: "/assets/images/icons/clock.svg",
  },
  canceled: {
    title: "الاجتماعات الملغية",
    icon: "/assets/images/icons/reject.svg",
  },
};

export default function CalendarMeetings() {
  const [meetingModalOpen, setOpenMeetingModal] = useState<MeetingModalState>({
    open: false,
  });

  const [currentPage, setCurrentPage] = useState(1);

  const openMeetingModal = (data?: any, isEditing?: boolean) =>
    setOpenMeetingModal({ open: true, meeting: data, isEditing });

  const handleCloseModal = () => setOpenMeetingModal({ open: false });

  // const { data, isLoading } = useQuery<MeetingsResponse>({
  //   queryFn: getMeetingsService,
  //   queryKey: ["get-meetings"],
  // });

  const { data, isLoading } = useQuery<MeetingsResponse>({
    queryFn: async () =>
      getMeetingsService({
        page: currentPage,
        type: "governorate",
        filters: formatFilters(filters),
        q,
      }),
    queryKey: [
      "get-meetings",
      // currentPage,
      //  q,
      //  filters
    ],
  });

  const { counts, meetings, scheduled } = data || {};

  if (isLoading) {
    return <Loader />;
  }

   const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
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
            onClick={() => openMeetingModal()}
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
        {Object.entries(meetingsCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>

      <CreateMeetingModal
        open={meetingModalOpen?.open && !meetingModalOpen?.meeting}
        onClose={handleCloseModal}
      />

      <ShowMeetingModal
        open={
          meetingModalOpen?.meeting?.id && meetingModalOpen
            ? meetingModalOpen
            : { open: false }
        }
        onClose={handleCloseModal}
      />

      <AnnualCalendar scheduled={scheduled || []} />
      <Meetings meetings={meetings || []} openMeetingModal={openMeetingModal} />
    </Box>
  );
}
