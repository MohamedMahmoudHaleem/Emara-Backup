import ExportButton from "@/Components/ExportButton";
import {
  deleteTechnicalSupportRequestService,
  exportTechnicalSupportRequestsService,
  getTechnicalSupportRequestsService,
} from "@/services/technicalSupport";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CreateTechnicalSupportRequestModal from "./TechnicalSupportModals/CreateTechnicalSupportRequestModal";
import EditTechnicalSupportRequestModal from "./TechnicalSupportModals/EditTechnicalSupportRequestModal";

const techCount = {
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

export default function TechnicalSupport() {
  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: any | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTechnicalSupportRequestsService({
        page: currentPage,
      }),
    queryKey: ["get-technical-support", currentPage],
  });

  const { meta, technical_supports, count } = data || {};

  const handleCreateRequest = () => setOpenRequestModal({ open: true });

  const handleEditRequest = (data: any, isEditing?: boolean) =>
    setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const deleteTSRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteTechnicalSupportRequestService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-technical-support"] });
      toast.success({ title: "تم حذف الطلب", msg: "تم حذف طلب دعم فني." });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "الطلبات" },
            { name: "دعم فني" },
          ]}
        />
      </Box>
      <SectionTitle
        title="دعم فني"
        description="طلب المساعدة و الدعم الفني في المشاكل التقنية"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={handleCreateRequest}
          >
            طلب دعم فني جديد
          </Button>
        }
      />
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {Object.entries(techCount).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={count && count[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="كشف الدعم الفني"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.human", label: "تاريخ الطلب" },
          { key: "employee_number", label: "رقم الموظف" },
          { key: "job_title", label: "المسمي الوظيفي" },
          { key: "type.label", label: "نوع المشكلة" },
          { key: "level.label", label: "مستوي الأهميه" },
          { key: "status.label", label: "حالة الطلب" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row) => (
              <>
                {row?.actions?.is_viewable && (
                  <IconButton onClick={() => handleEditRequest(row)}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/eye.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton onClick={() => handleEditRequest(row, true)}>
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/edit.svg"
                      color="black"
                    />
                  </IconButton>
                )}
                {row?.actions?.is_deletable && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" &&
                      handleDeleteRequest(row?.id)
                    }
                  >
                    <SvgColor
                      width={18}
                      src="/assets/images/icons/delete.svg"
                      color="#F04438"
                    />
                  </IconButton>
                )}
              </>
            ),
          },
        ]}
        rows={technical_supports || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        filters={[]}
        hasSearch
        buttons={
          <>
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
              تحميل كشف الدعم الفني
            </Button>
            <ExportButton
              label="تحميل كشف الدعم النفسي"
              service={exportTechnicalSupportRequestsService}
            />
          </>
        }
      />
      <CreateTechnicalSupportRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditTechnicalSupportRequestModal
        open={openRequestModal?.request ? openRequestModal : { open: false }}
        onClose={handleCloseModal}
      />
      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب الدعم الفني"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteTSRequest.mutate}
      />
    </Box>
  );
}
