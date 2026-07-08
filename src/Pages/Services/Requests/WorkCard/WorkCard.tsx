import BreadCrumbs from "@/Components/BreadCrumbs";
import ExportButton from "@/Components/ExportButton";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  deleteWorkCardRequestService,
  exportWorkCardService,
  getWorkCardRequestsService,
} from "@/services/workCard";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import CreateWorkCardRequestModal from "./WorkCardModals/CreateWorkCardRequestModal";
import EditWorkCardRequestModal from "./WorkCardModals/EditWorkCardModal/EditWorkCardRequestModal";
import { type TWorkCardRequest } from "./workCard.type";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import StatusChip from "@/Components/StatusChip";

const workCardCounts = {
  total: { title: "إجمالي الطلبات", icon: "/assets/images/icons/files.svg" },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  finished: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function WorkCard() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();
  const [filters, setFilters] = useState<Record<string, any>>();

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TWorkCardRequest | null;
    isEditing?: boolean;
    IsView?: boolean;
  }>({ open: false });

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openWordCardRequestModal = (
    data?: TWorkCardRequest,
    isEditing?: boolean,
  ) => {
    return setOpenRequestModal({
      open: true,
      request: data,
      isEditing,
    });
  };

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteWorkCardRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteWorkCardRequestService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-work-card"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب بطاقة العمل.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getWorkCardRequestsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-work-card", currentPage, filters],
  });

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "الطلبات" },
            { name: "بطاقة عمل" },
          ]}
        />
      </Box>
      <SectionTitle
        title="بطاقة عمل"
        description="إصدار أو تجديد أو إستبدال بطاقة العمل الخاصة بك"
        button={
          <AuthorizationBoundary
            isElement
            permissions={"business_cards.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => openWordCardRequestModal()}
            >
              طلب بطاقة عمل جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(workCardCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={data?.data?.counts?.[key] || "-"}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="طلبات بطاقة العمل"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.human", label: "تاريخ الطلب" },
          { key: "employee_number", label: "رقم الموظف" },
          { key: "job_title", label: "المسمى الوظيفي" },
          { key: "type.label", label: "نوع الطلب" },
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
            renderValue: (row) => (
              <Box sx={{ display: "flex", gap: 1 }}>
                {row?.actions?.is_viewable && (
                  <IconButton
                    onClick={() => openWordCardRequestModal(row, false)}
                    size="small"
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => openWordCardRequestModal(row, true)}
                    size="small"
                  >
                    <SvgColor
                      color="black"
                      src="/assets/images/icons/pen.svg"
                      width={18}
                    />
                  </IconButton>
                )}
                {row?.actions?.is_deletable && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" &&
                      handleDeleteRequest(row?.id)
                    }
                    size="small"
                    sx={{ color: "#F04438" }}
                  >
                    <img src="/assets/images/icons/delete.svg" alt="حذف" />
                  </IconButton>
                )}
              </Box>
            ),
          },
        ]}
        rows={data?.data?.business_cards || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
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
            name: "type",
            type: "select",
            label: "نوع الطلب",
            options: enums?.business_cards?.type,
          },
          {
            name: "status",
            type: "select",
            label: "حالة الطلب",
            options: enums?.business_cards?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"business_cards.export"}
          >
            <ExportButton
              service={() => exportWorkCardService(formatFilters(filters))}
            />
          </AuthorizationBoundary>
        }
      />
      <CreateWorkCardRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditWorkCardRequestModal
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
        title="حذف طلب بطاقة عمل"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteWorkCardRequest.mutate}
      />
    </Box>
  );
}
