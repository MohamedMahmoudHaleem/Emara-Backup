import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteNewsContentService,
  getNewsContentService,
} from "@/services/content/news";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { INewsContent } from "./newsContent.type";
import CreateNewsContentModal from "./NewsContentForms/CreateNewsContentModal";
import NewsContentEditModal from "./NewsContentForms/NewsContentUpdate/NewsContentEditModal";

const newsCounts = [
  {
    key: "total",
    title: "إجمالى الأخبار",
    icon: "/assets/images/icons/news.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "unpublished",
    title: "الأخبار قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "الأخبار المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  //   {
  //     key: "deleted",
  //     title: "الأخبار المحذوفة",
  //     icon: "/assets/images/icons/cancel-circle.svg",
  //     iconBgColor: "#FEF3F2",
  //     iconColor: "#B42318",
  //   },
];

export default function NewsContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateNewsContentModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    newsContent?: INewsContent;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditNewsContentModal = ({
    newsContent,
    isView,
  }: { newsContent?: INewsContent; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      newsContent,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteNewsContentService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-news-content"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف النموذج الخاص بك",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getNewsContentService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-news-content", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة أخبار ويومية الإمارة" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {newsCounts.map((item) => (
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

      <CreateNewsContentModal
        open={openCreateModal}
        onClose={closeCreateModal}
      />

      <NewsContentEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        newsContent={openEditModal?.newsContent}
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
        title="حذف الخبر"
        subtitle="هل أنت متأكد من حذف هذا الخبر؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الأخبار"
        emptyState={{
          title: "لا توجد أخبار حتى الآن",
          subtitle: "لم تقم بنشر أي خبر بعد. يُمكنك إضافة خبر جديد من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان الخبر" },
          { key: "content", label: "محتوى الخبر" },
          {
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "is_published",
            label: "حالة الخبر",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_published ? "منشور" : "غير منشور"}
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
                      openEditNewsContentModal({
                        newsContent: row as INewsContent,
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
                      openEditNewsContentModal({
                        newsContent: row as INewsContent,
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
          //   {
          //     name: "is_published",
          //     label: "حالة الخبر",
          //     type: "select",
          //     options: [
          //       { label: "مسودة", value: "0" },
          //       { label: "تم النشر", value: "1" },
          //     ],
          //   },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"manager.news_articles.view_any"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateNewsContentModal}
            >
              إضافة خبر جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
