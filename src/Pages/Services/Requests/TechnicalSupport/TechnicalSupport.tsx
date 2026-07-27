import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteTechnicalSupportRequestService,
  exportTechnicalSupportRequestsService,
  getTechnicalSupportRequestsService,
} from "@/services/technicalSupport";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CreateTechnicalSupportRequestModal from "./TechnicalSupportModals/CreateTechnicalSupportRequestModal";
import EditTechnicalSupportRequestModal from "./TechnicalSupportModals/EditTechnicalSupportRequestModal";

const techCount = {
  total: { title: "إجمالي الطلبات", icon: "/assets/images/icons/files.svg" },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function TechnicalSupport() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const [filters, setFilters] = useState<any>();
  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: any | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTechnicalSupportRequestsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-technical-support", currentPage, filters],
  });

  const { meta, technical_support_requests, count } = data || {};

  const handleCreateRequest = () => setOpenRequestModal({ open: true });

  const handleEditRequest = (data: any, isEditing?: boolean) =>
    setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const deleteTSRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteTechnicalSupportRequestService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-technical-support"] });
      toast.success({ title: "تم حذف الطلب", msg: "تم حذف طلب دعم فني." });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "الطلبات" },
            { name: "دعم فني" },
          ]}
        />
      </Box>
      <SectionTitle
        title="دعم فني"
        description="طلب المساعدة و الدعم الفني في المشاكل التقنية"
        button={
          <AuthorizationBoundary
            isElement
            permissions={"technical_support_requests.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={handleCreateRequest}
            >
              طلب دعم فني جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(techCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={count?.[key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="كشف الدعم الفني"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.string", label: "تاريخ الطلب" },
          { key: "type.label", label: "نوع المشكلة" },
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
                    onClick={() => handleEditRequest(row, false)}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => handleEditRequest(row, true)}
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
        rows={technical_support_requests || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={meta?.last_page}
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
            label: "نوع المشكلة",
            type: "select",
            options: enums?.technical_support_requests?.type,
          },
          {
            name: "level",
            label: "مستوى الأهميه",
            type: "select",
            options: enums?.technical_support_requests?.level,
          },
          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.technical_support_requests?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"technical_support_requests.export"}
          >
            <ExportButton
              service={() =>
                exportTechnicalSupportRequestsService(formatFilters(filters))
              }
            />
          </AuthorizationBoundary>
        }
      />
      <CreateTechnicalSupportRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditTechnicalSupportRequestModal
        open={openRequestModal?.request ? openRequestModal : { open: false }}
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />
      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب الدعم الفني"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteTSRequest.mutate}
      />
    </Box>
  );
}
