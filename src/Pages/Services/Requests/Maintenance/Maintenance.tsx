import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteMaintenanceRequestService,
  getMaintenanceRequestsService,
} from "@/services/maintenance";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { invalidateChartQueries } from "@utils/helpers/invalidateChartQueries";
import { useState } from "react";
import MaintenanceCharts from "./MaintenanceCharts/MaintenanceCharts";
import CreateMaintenanceRequestModal from "./MaintenanceModals/CreateMaintenanceRequestModal";
import EditMaintenanceRequestModal from "./MaintenanceModals/EditMaintenanceModal/EditMaintenanceRequestModal";
import { TMaintenanceRequest } from "./maintenance.type";

const maintenanceCounts = {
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

export default function Maintenance() {
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const toast = useToaster();

  const [filters, setFilters] = useState<Record<string, any>>();
  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TMaintenanceRequest | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openMaintenanceRequestModal = (
    data?: TMaintenanceRequest,
    isEditing?: boolean,
  ) => {
    return setOpenRequestModal({
      open: true,
      request: data,
      isEditing,
    });
  };
  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteMaintenanceRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteMaintenanceRequestService({
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-maintenance"] });
      invalidateChartQueries(queryClient, "maintenance");
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });

      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getMaintenanceRequestsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-maintenance", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="تقديم ومتابعة طلبات الصيانة" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(maintenanceCounts).map(([key, item]) => (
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

      <Box sx={{ mb: 4 }}>
        <MaintenanceCharts />
      </Box>

      <CustomTable
        emptyState={{
          title: "لا توجد طلبات صيانة حتى الآن",
          subtitle: "لم تقم بإضافة أي طلب صيانة بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title="الطلبات"
        columns={[
          { key: "id", label: "رقم الطلب" },
          {
            key: "created_at.human",
            label: "تاريخ الطلب",
            renderValue: (row) =>
              row?.created_at?.string &&
              new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
          },
          { key: "type.label", label: "نوع الصيانة" },
          { key: "level.label", label: "مستوي الأهميه" },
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
                    onClick={() => openMaintenanceRequestModal(row, false)}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => openMaintenanceRequestModal(row, true)}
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
        rows={data?.data?.maintenance_requests || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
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
            name: "type",
            label: "نوع الصيانة",
            type: "select",
            options: enums?.maintenance_requests?.type,
          },
          {
            name: "level",
            label: "مستوى الأهميه",
            type: "select",
            options: enums?.maintenance_requests?.level,
          },
          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.maintenance_requests?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"maintenance_requests.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => openMaintenanceRequestModal()}
            >
              إضافة طلب جديد
            </Button>
          </AuthorizationBoundary>
        }
      />

      <CreateMaintenanceRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />

      <EditMaintenanceRequestModal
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
        onDelete={deleteMaintenanceRequest.mutate}
      />
    </Box>
  );
}
