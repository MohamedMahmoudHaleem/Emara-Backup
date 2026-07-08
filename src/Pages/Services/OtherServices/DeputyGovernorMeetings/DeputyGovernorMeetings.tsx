import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import {
  deleteDeputyGovernorMeetingRequestService,
  exportDeputyGovernorMeetingsService,
  getDeputyGovernorMeetingsRequestService,
} from "@/services/deputyGovernorMeetings";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { getArabicDate } from "@/utils/helpers/getArabicDate";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TDeputyGovernorMeetingRequest } from "./deputyGovernorMeetings.type";
import CreateDeputyGovernmentMeetingRequestModal from "./DeputyGovernorMeetingsRequestModals/CreateDeputyGovernmentMeetingRequestModal";
import EditDeputyGovernorMeetingRequestModal from "./DeputyGovernorMeetingsRequestModals/EditDeputyGoverMeetingRequestModel/EditDeputyGovernorMeetingRequestModal";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import StatusChip from "@/Components/StatusChip";

const DeputyGovernorMeetingsCounts = {
  total: { title: "إجمالي الطلبات", icon: "/assets/images/icons/files.svg" },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  finished: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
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
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "حدمات أخري" },
            { name: "لقاء وكيل الإمارة" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="لقاء وكيل الإمارة"
          description="يُمكنك معرفة اليوم المتاح هذا الشهر لإجراء لقاء مع وكيل الإمارة "
          button={
            <AuthorizationBoundary
              isElement
              permissions={"deputy_governor_meetings.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor width={20} src="/assets/images/icons/plus.svg" />
                }
                onClick={() => openDeputyGovernorMeetingsRequestModal()}
              >
                طلب موعد مقابلة
              </Button>
            </AuthorizationBoundary>
          }
        />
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
            <Typography fontSize={14}>
              يُمكنك حجز موعد للمقابلة في هذا اليوم
            </Typography>
          </Box>
        </Box>
      </Box>
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(DeputyGovernorMeetingsCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={data?.data?.counts?.[key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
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
        title="كشف طلبات لقاء وكيل الإمارة"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.human", label: "تاريخ الطلب" },
          { key: "employee_number", label: "رقم الموظف" },
          { key: "job_title", label: "المسمي الوظيفي" },
          { key: "interview_topic", label: "موضوع المقابلة" },
          { key: "interview_started_at.human", label: "موعد المقابلة" },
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
            renderValue: (row) => (
              <>
                {row?.actions?.is_viewable && (
                  <IconButton
                    onClick={() => {
                      openDeputyGovernorMeetingsRequestModal(row);
                    }}
                    size="small"
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => {
                      openDeputyGovernorMeetingsRequestModal(row, true);
                    }}
                    size="small"
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/edit.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_deletable && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" &&
                      handleDeleteRequest(row?.id)
                    }
                    size="small"
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/delete.svg"
                      color="black"
                    />
                  </IconButton>
                )}
              </>
            ),
          },
        ]}
        rows={data?.data?.governor_meetings || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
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
            permissions={"deputy_governor_meetings.export"}
          >
            <ExportButton service={exportDeputyGovernorMeetingsService} />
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
        title="حذف طلب لقاء وكيل الإمارة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteDeputyGovernorMeetingsRequest.mutate}
      />
    </Box>
  );
}
