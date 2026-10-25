import CustomCard from "@/Components/CustomCard";
import { CustomSwitch } from "@/Components/CustomSwitch";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteFormService,
  getFormsService,
  toggleFormStatusService,
} from "@/services/form";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const formsCounts = [
  {
    key: "total",
    title: "إجمالي النماذج",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "draft",
    title: "النماذج قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "published",
    title: "النماذج المنشورة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function FormsList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteForm = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteFormService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-forms"] });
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

  const toggleStatus = useMutation({
    mutationFn: async (id: number) => {
      return await toggleFormStatusService({
        id,
      });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["get-forms"] }),
    onError: () => toast.error({ msg: "حدث خطأ غير متوقع" }),
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getFormsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-forms", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة النماذج" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {formsCounts.map((item) => (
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

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteForm.mutate}
        title="حذف النموذج"
        subtitle="هل أنت متأكد من حذف هذا النموذج؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        emptyState={{
          title: "لا توجد نماذج حتى الآن",
          subtitle:
            "لم تقم بإضافة أي نموذج بعد. يُمكنك إضافة نموذج جديد من هنا",
        }}
        title="النماذج"
        columns={[
          { key: "title", label: "عنوان النموذج" },
          { key: "description", label: "وصف النموذج" },
          {
            key: "is_published",
            label: "حالة النموذج",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_published ? "تم النشر" : "مسودة"}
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
            key: "toggle",
            label: "إتاحة النموذج",
            renderValue: (row) => (
              <CustomSwitch
                checked={row?.is_published}
                disabled={
                  toggleStatus?.isPending && toggleStatus.variables === row?.id
                }
                onClick={() => toggleStatus?.mutate(row?.id)}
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
                      navigate(`/unit-management/forms/${row?.id}`)
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      navigate(`/unit-management/forms/${row?.id}/edit`)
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
          {
            name: "is_published",
            label: "حالة النموذج",
            type: "select",
            options: [
              { label: "مسودة", value: "0" },
              { label: "تم النشر", value: "1" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary isElement permissions={"forms.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => navigate("/unit-management/forms/create")}
            >
              إضافة نموذج جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
