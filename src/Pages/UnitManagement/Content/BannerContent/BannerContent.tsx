import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteBannerService,
  getBannersService,
} from "@/services/content/banners";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { IBanner } from "./bannerContent.type";
import CreateBannerModal from "./BannerContentForms/CreateBannerModal";
import BannerEditModal from "./BannerContentForms/BannerContentUpdate/BannerEditModal";

const bannerCounts = [
  {
    key: "total",
    title: "إجمالى البانرات",
    icon: "/assets/images/icons/card.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175CD3",
  },
  {
    key: "active",
    title: "البانرات النشطة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  {
    key: "inactive",
    title: "البانرات غير النشطة",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
];

export default function BannerContent() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const closeCreateModal = () => setOpenCreateModal(false);
  const openCreateBannerModal = () => setOpenCreateModal(true);

  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    banner?: IBanner;
    isView?: boolean;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditBannerModal = ({
    banner,
    isView,
  }: { banner?: IBanner; isView?: boolean } = {}) => {
    return setOpenEditModal({
      open: true,
      banner,
      isView,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteBannerService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-banners"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف البانر الخاص بك",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getBannersService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-banners", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة البانرات" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {bannerCounts.map((item) => (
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

      <CreateBannerModal open={openCreateModal} onClose={closeCreateModal} />

      <BannerEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        banner={openEditModal?.banner}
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
        title="حذف البانر"
        subtitle="هل أنت متأكد من حذف هذا البانر؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="البانرات"
        emptyState={{
          title: "لا توجد بانرات حتى الآن",
          subtitle: "لم تقم بنشر أي بانر بعد. يُمكنك إضافة بانر جديد من هنا",
        }}
        columns={[
          { key: "title", label: "عنوان البانر" },
          {
            key: "image",
            label: "صورة البانر",
            renderValue: (row) =>
              row?.image?.url ? (
                <Box
                  component="img"
                  src={row?.image?.url}
                  alt={row?.title}
                  sx={{
                    width: "80px",
                    height: "32px",
                    objectFit: "cover",
                    borderRadius: "6px",
                  }}
                />
              ) : (
                "-"
              ),
          },
          { key: "starts_at.human", label: "تاريخ بداية العرض" },
          { key: "ends_at.human", label: "تاريخ نهاية العرض" },
          {
            key: "is_active",
            label: "حالة البانر",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_active ? "نشط" : "غير نشط"}
                color={row?.is_active ? "#085D3A" : "#4D5761"}
                backgroundColor={row?.is_active ? "#ECFDF3" : "#F9FAFB"}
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
                      openEditBannerModal({
                        banner: row as IBanner,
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
                      openEditBannerModal({
                        banner: row as IBanner,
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
            label: "تاريخ بداية العرض",
            children: [
              { name: "starts_at_from", label: "من" },
              { name: "starts_at_to", label: "إلى" },
            ],
          },
          {
            name: "is_active",
            label: "حالة البانر",
            type: "select",
            options: [
              { label: "نشط", value: "1" },
              { label: "غير نشط", value: "0" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary isElement permissions={"banners.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={openCreateBannerModal}
            >
              إضافة بانر جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
