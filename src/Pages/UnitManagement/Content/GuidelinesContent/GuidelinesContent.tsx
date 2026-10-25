import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteGuidelinesContentService,
  getGuidelinesContentService,
} from "@/services/content/guidelines";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { IGuideline } from "./guidelinesContent.type";
import CreateGuidelineModal from "./GuidelinesContentForms/CreateGuidelineModal";
import GuidelineEditModal from "./GuidelinesContentForms/GuidelinesContentUpdate/GuidelineEditModal";

const guidelinesCounts = [
  {
    key: "total",
    title: "إجمالى الأدلة الإرشادية",
    icon: "/assets/images/icons/document.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175CD3",
  },
  {
    key: "unpublished",
    title: "الأدلة الإرشادية قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "الأدلة الإرشادية المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function GuidelinesContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateGuidelineModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    guideline?: IGuideline;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditGuidelineModal = ({
    guideline,
    isView,
  }: { guideline?: IGuideline; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      guideline,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteGuidelinesContentService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-guidelines-content"],
      });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الدليل الإرشادي",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getGuidelinesContentService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-guidelines-content", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الأدلة الإرشادية" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {guidelinesCounts.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={data?.counts?.[item?.key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <CreateGuidelineModal open={openCreateModal} onClose={closeCreateModal} />

      <GuidelineEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        guideline={openEditModal?.guideline}
        isView={openEditModal?.isView}
        onEdit={() =>
          setOpenEditModal((prev) => ({
            ...prev,
            isView: false,
          }))
        }
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteForm.mutate}
        title="حذف الدليل الإرشادي"
        subtitle="هل أنت متأكد من حذف هذا الدليل الإرشادي؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الملفات"
        emptyState={{
          title: "لا توجد أدلة إرشادية حتى الآن",
          subtitle:
            "لم تقم بإضافة دليل إرشادي بعد. يُمكنك إضافة دليل إرشادي جديد من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان الدليل الإرشادي" },
          { key: "description", label: "وصف الدليل الإرشادي" },
          {
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "is_published",
            label: "حالة الدليل الإرشادي",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_published ? "منشور" : "قيد الإعداد"}
                color={row?.is_published ? "#085D3A" : "#4D5761"}
                backgroundColor={row?.is_published ? "#ECFDF3" : "#F9FAFB"}
              />
            ),
          },
          {
            key: "abilities",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.abilities?.view && (
                  <IconButton
                    onClick={() =>
                      openEditGuidelineModal({
                        guideline: row as IGuideline,
                        isView: true,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      openEditGuidelineModal({
                        guideline: row as IGuideline,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}
                {row?.abilities?.delete && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" && openDelete(row?.id)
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
        rows={data?.data || []}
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
            label: "تاريخ النشر",
            children: [
              { name: "published_at_from", label: "من" },
              { name: "published_at_to", label: "إلى" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"manager.regulations.guidelines.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateGuidelineModal}
            >
              إضافة دليل إرشادي جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
