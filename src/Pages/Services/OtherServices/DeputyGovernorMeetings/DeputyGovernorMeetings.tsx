import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteDeputyGovernorMeetingRequestService,
  getDeputyGovernorMeetingsRequestService,
} from "@/services/deputyGovernorMeetings";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { getArabicDate } from "@/utils/helpers/getArabicDate";
import useDebounce from "@/utils/hooks/useDebounce";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TDeputyGovernorMeetingRequest } from "./deputyGovernorMeetings.type";
import DeputyGovernorMeetingsCharts from "./DeputyGovernorMeetingsCharts/DeputyGovernorMeetingsCharts";
import CreateDeputyGovernmentMeetingRequestModal from "./DeputyGovernorMeetingsRequestModals/CreateDeputyGovernmentMeetingRequestModal";
import EditDeputyGovernorMeetingRequestModal from "./DeputyGovernorMeetingsRequestModals/EditDeputyGoverMeetingRequestModel/EditDeputyGovernorMeetingRequestModal";

const DeputyGovernorMeetingsCounts = {
  total: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  finished: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  rejected: {
    title: "الطلبات المرفوضة",
    icon: "/assets/images/icons/cancel-circle.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
  },
};

export default function DeputyGovernorMeetings() {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TDeputyGovernorMeetingRequest | null;
    isEditing?: boolean;
  }>({ open: false });

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDeputyGovernorMeetingsRequestModal = (
    data?: TDeputyGovernorMeetingRequest,
    isEditing?: boolean,
  ) => setOpenRequestModal({ open: true, request: data, isEditing });
  const handleCloseModal = () => setOpenRequestModal({ open: false });
  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteDeputyGovernorMeetingsRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteDeputyGovernorMeetingRequestService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-deputyGovernorMeetings-request"],
      });
      invalidateChartQueries(queryClient, "deputy-governor-meetings");
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب المقابلة.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getDeputyGovernorMeetingsRequestService({
        page: currentPage,
        filters: formatFilters(filters),
        q,
      }),
    queryKey: ["get-deputyGovernorMeetings-request", currentPage, q, filters],
  });

  const { enums } = useEnums();

  return (
    <Box>
      <Box>
        <SectionTitle title="تقديم ومتابعة طلبات لقاء وكيل الإمارة" />
        <Box mb={3} sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box
            sx={{
              width: "50px",
              height: "50px",
              borderRadius: "50%",
              bgcolor: "#F9FAFB",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <SvgColor
              width={28}
              src="/assets/images/icons/calendar.svg"
              color="#067647"
            />
          </Box>
          <Box>
            <Typography fontWeight={700} fontSize={18} mb={1}>
              {getArabicDate()}
            </Typography>
            <Typography color="#384250" fontSize={14}>
              يُمكنك حجز موعد للمقابلة في هذا اليوم
            </Typography>
          </Box>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(DeputyGovernorMeetingsCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.title}>
            <CustomCard
              count={data?.data?.counts?.[key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <DeputyGovernorMeetingsCharts />

      <CustomTable
        emptyState={{
          title: "لا توجد طلبات لقاء حتى الآن",
          subtitle: "لم تقم بإضافة أي طلب لقاء مع وكيل الإمارة بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title="الطلبات"
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
          {
            name: "interview_topic",
            label: "موضوع المقابلة",
            type: "text",
          },
          {
            type: "date-time-range",
            label: "موعد المقابلة",
            children: [
              { name: "coverage_at_from", label: "من" },
              { name: "coverage_at_to", label: "إلى" },
            ],
          },

          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.deputy_governor_meeting?.status,
          },
        ]}
        columns={[
          { key: "id", label: "رقم الطلب" },
          {
            key: "created_at.human",
            label: "تاريخ الطلب",
            renderValue: (row) =>
              row?.created_at?.string &&
              new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
          },
          { key: "interview_topic", label: "موضوع المقابلة" },
          {
            key: "interview_started_at.human",
            label: "موعد المقابلة",
            renderValue: (row) =>
              row?.interview_started_at?.string &&
              new Date(row?.interview_started_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "status.value",
            label: "حالة الطلب",
            renderValue: (row) => {
              return <StatusChip status={row?.status?.value} />;
            },
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.actions?.is_viewable && (
                  <IconButton
                    onClick={() => {
                      openDeputyGovernorMeetingsRequestModal(row);
                    }}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => {
                      openDeputyGovernorMeetingsRequestModal(row, true);
                    }}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_deletable && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" &&
                      handleDeleteRequest(row?.id)
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <SvgColor
                      src="/assets/images/icons/delete.svg"
                      color="black"
                      width={20}
                    />
                  </IconButton>
                )}
              </Stack>
            ),
          },
        ]}
        rows={data?.data?.governor_meetings || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"deputy_governor_meetings.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor    
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => openDeputyGovernorMeetingsRequestModal()}
            >
              إضافة طلب جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <CreateDeputyGovernmentMeetingRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditDeputyGovernorMeetingRequestModal
        open={
          openRequestModal?.request?.id && openRequestModal
            ? openRequestModal
            : { open: false }
        }
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />
      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteDeputyGovernorMeetingsRequest.mutate}
      />
    </Box>
  );
}
