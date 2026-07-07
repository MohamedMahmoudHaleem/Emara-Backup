import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  deleteMaintenanceRequestService,
  exportMaintenanceService,
  getMaintenanceRequestsService,
} from "@/services/maintenance";
import { formatFilters } from "@/utils/helpers/formatFilters";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import CreateMaintenanceRequestModal from "./MaintenanceModals/CreateMaintenanceRequestModal";
import EditMaintenanceRequestModal from "./MaintenanceModals/EditMaintenanceModal/EditMaintenanceRequestModal";
import { TMaintenanceRequest } from "./maintenance.type";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

const maintenanceCounts = {
  total: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  finished: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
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
    IsView?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openMaintenanceRequestModal = (
    data?: TMaintenanceRequest,
    isEditing?: boolean,
    IsView?: boolean,
  ) => {
    return setOpenRequestModal({
      open: true,
      request: data,
      isEditing,
      IsView,
    });
  };
  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const handleViewEditModal = () =>
    setOpenRequestModal((prev) => ({ ...prev, IsView: false }));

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
      toast.success({
        title: "تم تحديث الطلب بنجاح",
        msg: "تم تحديث طلب صيانة.",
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
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "الطلبات" },
            { name: "صيانة" },
          ]}
        />
      </Box>
      <SectionTitle
        title="طلبات الصيانة"
        description="إصدار أو تجديد أو إستبدال بطاقة العمل الخاصة بك"
        button={
          <AuthorizationBoundary
            isElement
            permissions={"maintenance_requests.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => openMaintenanceRequestModal()}
            >
              طلب دعم فني جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {Object.entries(maintenanceCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={data?.data?.counts[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="كشف طلبات الصيانة"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.human", label: "تاريخ الطلب" },
          { key: "employee_number", label: "رقم الموظف" },
          { key: "job_title", label: "المسمي الوظيفي" },
          { key: "type.label", label: "نوع الصيانة" },
          { key: "level.label", label: "مستوي الأهميه" },
          { key: "status.label", label: "حالة الطلب" },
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
                  <IconButton onClick={() => openMaintenanceRequestModal(row, false, true)}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => openMaintenanceRequestModal(row, true, false)}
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
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/delete.svg"
                      color="#F04438"
                    />
                  </IconButton>
                )}
              </>
            ),
          },
        ]}
        rows={data?.data?.maintenance_requests || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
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
            permissions={"maintenance_requests.export"}
          >
            <ExportButton
              service={() => exportMaintenanceService(formatFilters(filters))}
            />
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
        handleViewEditModal={handleViewEditModal}
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب بطاقة الصيانة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteMaintenanceRequest.mutate}
      />
    </Box>
  );
}
