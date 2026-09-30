import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteWorkflowService,
  getWorkflowsService,
} from "@/services/workflow";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const workflowsCounts = [
  {
    key: "total",
    title: "إجمالى المسارات",
    icon: "/assets/images/icons/workflow.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "inactive",
    title: "المسارات قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "active",
    title: "المسارات النشطة",
    icon: "/assets/images/icons/check-in-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function WorkflowList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteWorkflow = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteWorkflowService({
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-workflows"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });

      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getWorkflowsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-workflows", currentPage, filters],
  });

  return (
    <>
      <SectionTitle title="إدارة ومتابعة مسارات العمل" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {workflowsCounts.map((item) => (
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
        onDelete={deleteWorkflow.mutate}
        title="حذف الإدارة"
        subtitle="هل أنت متأكد من حذف هذه الإدارة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="المسارات"
        columns={[
          { key: "title", label: "عنوان المسار" },
          {
            key: "steps",
            label: "مراحل المسار",
            renderValue: (row) => (
              <Typography>{row?.steps?.length ?? 0}</Typography>
            ),
          },
          {
            key: "is_active",
            label: "حالة المسار",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_active ? "نشط" : "غير نشط"}
                color={row?.is_active ? "#085D3A" : "#912018"}
                backgroundColor={row?.is_active ? "#ECFDF3" : "#FEF3F2"}
              />
            ),
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.abilities?.view && (
                  <IconButton
                    onClick={() =>
                      navigate(`/unit-management/workflow/${row?.id}`)
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      navigate(`/unit-management/workflow/${row?.id}?edit=true`)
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
            name: "is_active",
            label: "حالة المسار",
            type: "select",
            options: [
              { label: "نشط", value: "1" },
              { label: "غير نشط", value: "0" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        emptyState={{
          title: "لا توجد مسارات حتى الآن",
          subtitle: "لم تقم بإضافة أي مسار بعد. يُمكنك إضافة مسار جديد من هنا",
        }}
        buttons={
          <AuthorizationBoundary isElement permissions={"workflows.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => navigate("/unit-management/workflow/create")}
            >
              إضافة مسار جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </>
  );
}
