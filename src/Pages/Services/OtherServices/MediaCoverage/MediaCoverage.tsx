import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";

import DeleteDialogue from "@/Components/DeleteDialogue";
import {
  deleteMediaCoverageService,
  getMediaCoverageService,
} from "@/services/mediaCoverage";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomTable from "@Components/CustomTable/CustomTable";
import ExportAsButton from "@Components/ExportAsButton";
import StatusChip from "@Components/StatusChip";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { TMediaCoverage } from "./mediaCoverage.type";
import CreateMediaCoverageModal from "./MediaCoverageModals/CreateMediaCoverageModal";
import EditMediaCoverageModal from "./MediaCoverageModals/EditMediaCoverageModal/EditMediaCoverageModal";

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
      }),
    queryKey: ["get-media-coverage", currentPage],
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
                settings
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
            filters={[]}
            hasSearch
            buttons={
              <>
                <ExportAsButton />
                <Button
                  sx={{
                    bgcolor: "#0D121C",
                    color: "#fff",
                    minWidth: "fit-content",
                  }}
                >
                  <SvgColor
                    src="/assets/images/icons/download.svg"
                    color="#fff"
                    width={15.5}
                  />
                  تحميل كشف التغطيات
                </Button>
              </>
            }
          />
        </Box>
      </Box>
    </>
  );
}
