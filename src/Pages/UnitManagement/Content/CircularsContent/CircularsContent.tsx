import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteCircularsContentService,
  getCircularsContentService,
} from "@/services/content/circulars";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { ICircular } from "./circularsContent.type";
import CircularEditModal from "./CircularsContentForms/CircularsContentUpdate/CircularEditModal";
import CreateCircularModal from "./CircularsContentForms/CreateCircularModal";

const circularsCounts = [
  {
    key: "total",
    title: "إجمالى التعميمات",
    icon: "/assets/images/icons/mail.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#B54708",
  },
  {
    key: "unpublished",
    title: "التعميمات قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "التعميمات المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function CircularsContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateCircularModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    circular?: ICircular;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditCircularModal = ({
    circular,
    isView,
  }: { circular?: ICircular; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      circular,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteCircularsContentService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["get-circulars-content"],
      });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف التعميم",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getCircularsContentService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-circulars-content", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة التعميمات" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {circularsCounts.map((item) => (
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

      <CreateCircularModal open={openCreateModal} onClose={closeCreateModal} />

      <CircularEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        circular={openEditModal?.circular}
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
        title="حذف التعميم"
        subtitle="هل أنت متأكد من حذف هذا التعميم؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الملفات"
        emptyState={{
          title: "لا توجد تعميمات حتى الآن",
          subtitle: "لم تقم بإضافة تعميم بعد. يُمكنك إضافة تعميم جديد من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان التعميم" },
          { key: "description", label: "وصف التعميم" },
          {
            key: "published_at.human",
            label: "تاريخ النشر",
            renderValue: (row) =>
              row?.published_at?.string &&
              new Date(row?.published_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "is_published",
            label: "حالة التعميم",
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
                      openEditCircularModal({
                        circular: row as ICircular,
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
                      openEditCircularModal({
                        circular: row as ICircular,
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
            permissions={"manager.regulations.circulars.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateCircularModal}
            >
              إضافة تعميم جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
