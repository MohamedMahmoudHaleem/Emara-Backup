import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteStaticPageService,
  getStaticPagesService,
} from "@/services/content/staticPages";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getContentPreview } from "../staticPage.utils";
import type {
  StaticPageCounts,
  StaticPagesListApiResponse,
} from "../types/staticPages.type";

const STATIC_PAGES_PATH = "/unit-management/content/static-pages";

const staticPagesCounts: {
  key: keyof StaticPageCounts;
  title: string;
  icon: string;
  iconBgColor: string;
  iconColor: string;
}[] = [
  {
    key: "total",
    title: "إجمالي الصفحات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "unpublished",
    title: "الصفحات غير المنشورة",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "الصفحات المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function StaticPagesList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteStaticPage = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteStaticPageService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-static-pages"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الصفحة الثابتة",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery<StaticPagesListApiResponse>({
    queryFn: async () =>
      getStaticPagesService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-static-pages", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الصفحات الثابتة" />

      {!!data?.counts && (
        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {staticPagesCounts.map((item) => (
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
      )}

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteStaticPage.mutate}
        title="حذف الصفحة الثابتة"
        subtitle="هل أنت متأكد من حذف هذه الصفحة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الصفحات الثابتة"
        emptyState={{
          title: "لا توجد صفحات ثابتة حتى الآن",
          subtitle:
            "لم تقم بإضافة أي صفحة ثابتة بعد. يُمكنك إضافة صفحة جديدة من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان الصفحة" },
          {
            key: "content",
            label: "محتوى الصفحة",
            renderValue: (row) => (
              <Typography>{getContentPreview(row?.content)}</Typography>
            ),
          },
          {
            key: "is_published",
            label: "حالة الصفحة",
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
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "abilities",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                <IconButton
                  onClick={() => navigate(`${STATIC_PAGES_PATH}/${row?.id}`)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/eye.svg" />
                </IconButton>
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      navigate(`${STATIC_PAGES_PATH}/${row?.id}/edit`)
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
            permissions={"manager.static_pages.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => navigate(`${STATIC_PAGES_PATH}/create`)}
            >
              إضافة صفحة ثابتة جديدة
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
