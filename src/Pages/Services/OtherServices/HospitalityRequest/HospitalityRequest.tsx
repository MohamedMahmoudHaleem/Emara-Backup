import BreadCrumbs from "@/Components/BreadCrumbs";
import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteHospitalityRequestService,
  exportHospitalityRequestsService,
  getHospitalityRequestsService,
} from "@/services/hospitalityRequest";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import CreateHospitalityRequestModal from "./HospitalityRequestModals/CreateHospitalityRequestModal";
import EditHospitalityRequestModal from "./HospitalityRequestModals/EditHospitalityRequestModal/EditHospitalityRequestModal";
import { THospitalityRequest } from "./hospitalityRequest.type";

const hospitalityCounts = {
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

export default function HospitalityRequest() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [filters, setFilters] = useState<Record<string, any>>();

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: THospitalityRequest | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openHospitalityRequestModal = (
    data?: THospitalityRequest,
    isEditing?: boolean,
  ) => setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });
  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteHospitalityRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteHospitalityRequestService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-hospitality-request"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب الضيافة.",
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
      getHospitalityRequestsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-hospitality-request", currentPage, filters],
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "طلب ضيافة" },
          ]}
        />
      </Box>
      <SectionTitle
        title="طلب ضيافة"
        description="تقديم ومتابعة طلبات الضيافة"
        button={
          <AuthorizationBoundary
            isElement
            permissions={"hospitality_requests.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => openHospitalityRequestModal()}
            >
              طلب ضيافة جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(hospitalityCounts).map(([key, item]) => (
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
        title="كشف طلبات الضيافة"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.human", label: "تاريخ الطلب" },
          { key: "reserved_at.human", label: "تاريخ الضيافة" },
          { key: "reserved_at.time", label: "وقت الضيافة" },
          { key: "number_of_people", label: "عدد الاشخاص" },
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
            renderValue: (row) => {
              return (
                <Stack direction="row" gap={1}>
                  {row?.actions?.is_viewable && (
                    <IconButton
                      onClick={() => openHospitalityRequestModal(row)}
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/eye.svg" />
                    </IconButton>
                  )}
                  {row?.actions?.is_editable && (
                    <IconButton
                      onClick={() => openHospitalityRequestModal(row, true)}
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
              );
            },
          },
        ]}
        rows={data?.data?.hospitality_requests || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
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
            label: "تاريخ و وقت الضيافة",
            children: [
              { name: "reserved_at_from", label: "من" },
              { name: "reserved_at_to", label: "إلى" },
            ],
          },
          {
            name: "number_of_people",
            label: "عدد الأشخاص",
            type: "number",
          },
          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.hospitality_requests?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"hospitality_requests.export"}
          >
            <ExportButton
              service={() =>
                exportHospitalityRequestsService({
                  ...formatFilters(filters),
                })
              }
            />
          </AuthorizationBoundary>
        }
      />
      <CreateHospitalityRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditHospitalityRequestModal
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
        title="حذف طلب الضيافة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteHospitalityRequest.mutate}
      />
    </Box>
  );
}
