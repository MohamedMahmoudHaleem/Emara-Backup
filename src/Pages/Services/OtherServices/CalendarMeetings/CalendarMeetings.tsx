import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import TableTopBar from "@/Components/CustomTable/TableTopBar";
import Loader from "@/Components/Loader";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getMeetingsService } from "@/services/meetings";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import { Box, Button, Grid } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import AnnualCalendar from "./components/AnnualCalendar";
import CreateMeetingModal from "./components/MeetingForms/CreateMeetingModal";
import ShowMeetingModal from "./components/MeetingForms/ShowMeeting/ShowMeetingModal";
import Meetings from "./components/Meetings";
import { Meeting } from "./components/types/meeting";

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
    icon: "/assets/images/icons/check-in-circle.svg",
  },
  canceled: {
    title: "الاجتماعات الملغية",
    icon: "/assets/images/icons/reject.svg",
  },
};

export default function CalendarMeetings() {
  const { enums } = useEnums();
  const [meetingModalOpen, setOpenMeetingModal] = useState<MeetingModalState>({
    open: false,
  });
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const openMeetingModal = (data?: any, isEditing?: boolean) =>
    setOpenMeetingModal({ open: true, meeting: data, isEditing });

  const handleCloseModal = () => setOpenMeetingModal({ open: false });

  const { data, isPending } = useQuery<MeetingsResponse>({
    queryFn: () => getMeetingsService({ q, filters: formatFilters(filters) }),
    queryKey: ["get-meetings", q, filters],
  });
  const { counts, meetings, scheduled } = data || {};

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
          <AuthorizationBoundary isElement permissions={"meetings.create"}>
            <Button
              onClick={() => openMeetingModal()}
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
            >
              اضافة اجتماع جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(meetingsCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isPending}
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

      <TableTopBar
        title="الاجتماعات"
        hasSearch
        filters={[
          {
            type: "date-time-range",
            label: "تاريخ و وقت الاجتماع",
            children: [
              { name: "scheduled_at_from", label: "من" },
              { name: "scheduled_at_to", label: "إلى" },
            ],
          },
          {
            name: "type",
            label: "طريقة عقد الإجتماع",
            type: "select",
            options: enums?.meetings?.type,
          },
          {
            name: "status",
            label: "حالة الاجتماع",
            type: "select",
            options: enums?.meetings?.status,
          },
        ]}
        searchText={search}
        setSearchText={setSearch}
        filtersValue={filters}
        setFiltersValue={setFilters}
      />
      {isPending ? (
        <Loader />
      ) : (
        <Meetings
          meetings={meetings || []}
          openMeetingModal={openMeetingModal}
        />
      )}
    </Box>
  );
}
