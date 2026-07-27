import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteMediaCoverageService,
  exportMediaCoverageService,
  getMediaCoverageService,
} from "@/services/mediaCoverage";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CreateMediaCoverageModal from "./MediaCoverageModals/CreateMediaCoverageModal";
import EditMediaCoverageModal from "./MediaCoverageModals/EditMediaCoverageModal/EditMediaCoverageModal";
import { TMediaCoverage } from "./mediaCoverage.type";

const mediaCounts = {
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

export default function MediaCoverage() {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TMediaCoverage | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openMediaCoverageModal = (data?: TMediaCoverage, isEditing?: boolean) =>
    setOpenRequestModal({ open: true, request: data, isEditing });
  const handleCloseModal = () => setOpenRequestModal({ open: false });
  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteMediaCoverage = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteMediaCoverageService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-media-coverage"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب التغطية.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getMediaCoverageService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-media-coverage", currentPage, filters],
  });

  const { counts, media_coverages, meta } = data || {};

  const { enums } = useEnums();

  return (
    <>
      <CreateMediaCoverageModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditMediaCoverageModal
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
        onDelete={deleteMediaCoverage.mutate}
      />
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "التغطية الإعلامية" },
            ]}
          />
        </Box>

        <SectionTitle
          title="التغطية الإعلامية"
          description="لمتابعة آخر الأخبار والفعاليات والتقارير الإعلامية"
          button={
            <AuthorizationBoundary
              isElement
              permissions={"media_coverages.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => openMediaCoverageModal()}
              >
                طلب تغطية إعلامية
              </Button>
            </AuthorizationBoundary>
          }
        />

        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {Object.entries(mediaCounts)?.map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
              <CustomCard
                count={counts?.[key] || 0}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            alignItems: "center",
            justifyContent: "space-between",
            p: "0.5rem",
            width: "100%",
          }}
        ></Box>
        <Box>
          <CustomTable
            isLoading={isLoading}
            title="كشف التغطيات الإعلامية"
            columns={[
              { key: "id", label: "رقم الطلب" },
              { key: "created_at.date", label: "تاريخ الطلب" },
              { key: "coverage_at.date", label: "تاريخ التغطية الإعلامية" },
              { key: "coverage_at.time", label: "وقت التغطية الإعلامية" },
              { key: "number_of_people", label: "عدد الأشخاص" },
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
                renderValue: (row: any) => (
                  <Stack direction="row" gap={1}>
                    {row?.actions?.is_viewable && (
                      <IconButton
                        onClick={() => openMediaCoverageModal(row)}
                        sx={{ width: "32px", height: "32px" }}
                      >
                        <img src="/assets/images/icons/eye.svg" />
                      </IconButton>
                    )}
                    {row?.actions?.is_editable && (
                      <IconButton
                        onClick={() => openMediaCoverageModal(row, true)}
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
                ),
              },
            ]}
            rows={media_coverages}
            hasPagination
            totalPagesCount={meta?.last_page}
            page={currentPage}
            handlePageChange={setCurrentPage}
            buttons={
              <AuthorizationBoundary
                isElement
                permissions={"media_coverages.export"}
              >
                <ExportButton
                  service={() =>
                    exportMediaCoverageService({
                      ...formatFilters(filters),
                    })
                  }
                />
              </AuthorizationBoundary>
            }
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
                label: "تاريخ و وقت التغطية الإعلامية",
                children: [
                  { name: "coverage_at_from", label: "من" },
                  { name: "coverage_at_to", label: "إلى" },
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
                options: enums?.media_coverages?.status,
              },
            ]}
            setFiltersValue={setFilters}
            filtersValue={filters}
          />
        </Box>
      </Box>
    </>
  );
}
