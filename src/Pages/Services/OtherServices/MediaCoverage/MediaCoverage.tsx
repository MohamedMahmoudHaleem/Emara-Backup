import { Box, Button, Grid, IconButton } from "@mui/material";

import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import {
  deleteMediaCoverageService,
  exportMediaCoverageService,
  getMediaCoverageService,
} from "@/services/mediaCoverage";
import useToaster from "@/utils/hooks/useSnackbar";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TMediaCoverage } from "./mediaCoverage.type";
import CreateMediaCoverageModal from "./MediaCoverageModals/CreateMediaCoverageModal";
import EditMediaCoverageModal from "./MediaCoverageModals/EditMediaCoverageModal/EditMediaCoverageModal";
import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import StatusChip from "@/Components/StatusChip";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";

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
  const [filters, setFilters] = useState<Record<string, any>>();

    const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TMediaCoverage | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openMediaCoverageModal = (data?: TMediaCoverage, isEditing?: boolean) =>
    setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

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
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getMediaCoverageService({
        page: currentPage,
        type: "governorate",
        filters: formatFilters(filters),
      }),
    queryKey: ["get-media-coverage", currentPage, q, filters],
  });

  const { counts, media_coverages, meta } = data || {};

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
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => openMediaCoverageModal()}
            >
              طلب تغطية إعلامية
            </Button>
          }
        />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {Object.entries(mediaCounts)?.map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
              <CustomCard
                count={counts && counts[key]}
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
                renderValue: (row: any) => (
                  <>
                    {row?.actions?.is_viewable && (
                      <IconButton onClick={() => openMediaCoverageModal(row)}>
                        <SvgColor
                          width={18}
                          src="/assets/images/icons/eye.svg"
                          color="black"
                        />
                      </IconButton>
                    )}
                    {row?.actions?.is_editable && (
                      <IconButton
                        onClick={() => openMediaCoverageModal(row, true)}
                      >
                        <SvgColor
                          width={18}
                          src="/assets/images/icons/edit.svg"
                          color="black"
                        />
                      </IconButton>
                    )}
                    {row?.actions?.is_deletable && (
                      <IconButton onClick={() => handleDeleteRequest(row?.id)}>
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
            rows={media_coverages}
            hasPagination
            totalPagesCount={meta?.last_page}
            page={currentPage}
            handlePageChange={setCurrentPage}
            hasSearch
            buttons={<ExportButton service={exportMediaCoverageService} />}
            searchText={search}
            setSearchText={setSearch}
            filters={[
              {
                type: "date-range",
                label: "تاريخ النشر",
                children: [
                  { name: "published_at_from", label: "من" },
                  { name: "published_at_to", label: "إلى" },
                ],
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
