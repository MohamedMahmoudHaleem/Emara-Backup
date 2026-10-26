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
import { hasActiveFilters } from "@/Components/CustomTable/CustomTable";
import {
  EmptyStateContent,
  TableNoData,
} from "@/Components/CustomTable/EmptyTable";

interface MeetingsResponse {
  counts: Record<string, number>;
  meetings: Meeting[];
  scheduled: any[];
  meta: { current_page: number };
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
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  upcoming: {
    title: "الاجتماعات القادمة",
    icon: "/assets/images/icons/timing.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  completed: {
    title: "الاجتماعات المكتملة",
    icon: "/assets/images/icons/check-in-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  canceled: {
    title: "الاجتماعات الملغية",
    icon: "/assets/images/icons/reject.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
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
  const { counts, meetings, scheduled, meta } = data || {};

  const isSearchedOrFiltered = !!q?.trim() || hasActiveFilters(filters);

  const isNoData =
    !isPending &&
    !meetings?.length &&
    (meta?.current_page ?? 1) <= 1 &&
    !isSearchedOrFiltered;

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الاجتماعات الخاصة بك" />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(meetingsCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isPending}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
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

      <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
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
          buttons={<CreateButton openMeetingModal={openMeetingModal} />}
        />
        {isPending ? (
          <Loader />
        ) : isNoData ? (
          <TableNoData
            title="لا يوجد اجتماعات حتى الآن"
            subtitle="لم تتم إضافة أي اجتماعات بعد"
            action={<CreateButton openMeetingModal={openMeetingModal} />}
          />
        ) : !meetings?.length ? (
          <Box sx={{ width: 1, py: 16 }}>
            <EmptyStateContent
              icon="/assets/images/icons/table/search-failed.svg"
              title="لا توجد نتائج"
              subtitle="عذرًا!، لم يتم العثور على أي نتائج تطابق بحثك"
            />
          </Box>
        ) : (
          <Meetings
            meetings={meetings || []}
            openMeetingModal={openMeetingModal}
          />
        )}
      </Box>
    </Box>
  );
}


const CreateButton = ({
  openMeetingModal,
}: {
  openMeetingModal: () => void;
}) => (
  <AuthorizationBoundary isElement permissions={"meetings.create"}>
    <Button
      onClick={() => openMeetingModal()}
      variant="contained"
      startIcon={
        <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
      }
    >
      اضافة اجتماع جديد
    </Button>
  </AuthorizationBoundary>
);
