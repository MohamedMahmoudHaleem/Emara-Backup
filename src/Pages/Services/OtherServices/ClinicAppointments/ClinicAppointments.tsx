import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteClinicService,
  exportClinicService,
  getClinicService,
} from "@/services/clinic";
import { formatFilters } from "@/utils/helpers/formatFilters";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import CreateClinicRequestModal from "./ClinicForms/CreateClinicRequestModal";
import ShowClinicRequestModal from "./ClinicForms/ShowClinic/ShowClinicRequestModal";
import { IClinic } from "./types/clinic.type";

const clinicCounts = {
  total: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function ClinicAppointments() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setOpenDeleteModal] = useState<number | null>(null);

  const [requestModalOpen, setRequestModalOpen] = useState<{
    open: boolean;
    request?: IClinic | null;
    isEditing?: boolean;
  }>({ open: false });

  const openClinicModal = (data?: IClinic, isEditing?: boolean) =>
    setRequestModalOpen({ open: true, request: data, isEditing });

  const handleCloseModal = () => setRequestModalOpen({ open: false });

  const openEditMode = () =>
    setRequestModalOpen((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteClinic = useMutation({
    mutationFn: async () => {
      if (deleteModalOpen)
        return await deleteClinicService({ id: deleteModalOpen });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-clinic"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب حجز موعد.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getClinicService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-clinic", currentPage, filters],
  });

  const { counts, clinic_requests, meta } = data || {};
  const { enums } = useEnums();

  return (
    <>
      <CreateClinicRequestModal
        open={requestModalOpen?.open && !requestModalOpen?.request}
        onClose={handleCloseModal}
      />
      <ShowClinicRequestModal
        open={
          requestModalOpen?.request?.id && requestModalOpen
            ? requestModalOpen
            : { open: false }
        }
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />

      <DeleteDialogue
        open={!!deleteModalOpen}
        close={handleCloseDeleteModal}
        title="حذف طلب حجز موعد"
        subtitle="هل أنت متأكد من حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteClinic.mutate}
      />

      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "حدمات أخري" },
            { name: "عيادة الإمارة" },
          ]}
        />
      </Box>

      <Box>
        <SectionTitle
          title="عيادة الإمارة"
          description="تقديم ومتابعة طلبات حجز موعد عيادة الإمارة"
          button={
            <AuthorizationBoundary
              isElement
              permissions={"clinic_requests.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => openClinicModal()}
              >
                طلب حجز موعد
              </Button>
            </AuthorizationBoundary>
          }
        />
      </Box>

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(clinicCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>

      <CustomTable
        isLoading={isLoading}
        title="كشف طلبات حجز موعد"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.date", label: "تاريخ الطلب" },
          { key: "reserved_at.date", label: "تاريخ حجز الموعد" },
          { key: "reserved_at.time", label: "وقت حجز الموعد" },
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
            renderValue: (row: any) => {
              return (
                <Stack direction="row" gap={1}>
                  {row?.actions?.is_viewable && (
                    <IconButton
                      onClick={() => openClinicModal(row)}
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/eye.svg" />
                    </IconButton>
                  )}
                  {row?.actions?.is_editable && (
                    <IconButton
                      onClick={() => openClinicModal(row, true)}
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/edit.svg" />
                    </IconButton>
                  )}
                  {row?.actions?.is_deletable && (
                    <IconButton
                      onClick={() => handleDeleteRequest(row?.id)}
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
              );
            },
          },
        ]}
        rows={clinic_requests || []}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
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
            type: "date-time-range",
            label: "تاريخ و وقت حجز الموعد",
            children: [
              { name: "reserved_at_from", label: "من" },
              { name: "reserved_at_to", label: "إلى" },
            ],
          },

          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.clinic_requests?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"clinic_requests.export"}
          >
            <ExportButton service={exportClinicService} />
          </AuthorizationBoundary>
        }
      />
    </>
  );
}
