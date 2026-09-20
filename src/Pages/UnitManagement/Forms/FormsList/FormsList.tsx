import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import SettingsButton from "@/Components/SettingsButton";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { deleteFormService, getFormsService } from "@/services/form";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IForm } from "../form.type";
// import FormCreateModal from "../FormForms/FormCreateModal";
// import FormEditModal from "../FormForms/FormsUpdate/FormEditModal";

export default function FormsList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [openCreateModal, setOpenCreateModal] = useState<{
    open: boolean;
    form?: IForm;
  }>({ open: false });

  const closeCreateModal = () => setOpenCreateModal({ open: false });
  const openCreateFormModal = ({ form }: { form?: IForm } = {}) => {
    return setOpenCreateModal({
      open: true,
      form,
    });
  };
  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    form?: IForm;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditFormModal = ({ form }: { form?: IForm } = {}) => {
    return setOpenEditModal({
      open: true,
      form,
    });
  };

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
      getFormsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-forms", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة النماذج" />

      {/* <FormCreateModal
        open={openCreateModal?.open}
        onClose={closeCreateModal}
        form={openCreateModal?.form}
      />

      <FormEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        form={openEditModal?.form}
      /> */}

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteForm.mutate}
        title="حذف الإدارة"
        subtitle="هل أنت متأكد من حذف هذه الإدارة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="النماذج"
        columns={[
          { key: "name", label: "اسم الإدارة" },
          { key: "manager.name", label: "رئيس الإدارة" },
          { key: "employees_count", label: "عدد الموظفين" },
          {
            key: "storage",
            label: "المساحة التخزينية المخصصة",
            renderValue: (row) => (
              <Typography sx={{ direction: "rtl" }}>
                {row?.storage ?? 0} GB
              </Typography>
            ),
          },
          {
            key: "used_storage",
            label: "نسبة الإستهلاك",
            renderValue: (row) => (
              <Typography sx={{ direction: "rtl" }}>
                {row?.used_storage ?? 0} %
              </Typography>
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
                      navigate(
                        `/unit-management/organizational-structure/${row?.id}`,
                      )
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      openEditFormModal({
                        form: row as IForm,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}

                {(row?.abilities?.delete || row?.abilities?.create) && (
                  <SettingsButton
                    btnSx={{ rotate: "90deg" }}
                    menuItems={[
                      ...(row?.abilities?.create
                        ? [
                            {
                              label: "إضافة إدارة فرعية",
                              icon: "/assets/images/icons/questionnaire/add.svg",
                              color: "#161616",
                              onClick: () =>
                                openCreateFormModal({
                                  form: row as IForm,
                                }),
                            },
                          ]
                        : []),
                      ...(row?.abilities?.delete
                        ? [
                            {
                              label: "حذف",
                              icon: "/assets/images/icons/delete.svg",
                              color: "#B42318",
                              onClick: () => openDelete(row?.id),
                              loading: deleteForm?.isPending,
                            },
                          ]
                        : []),
                    ]}
                  />
                )}
              </Stack>
            ),
          },
        ]}
        rows={data?.data || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        filters={[
          {
            label: "عدد الموظفين",
            children: [
              { name: "employees_count_from", label: "من", type: "number" },
              { name: "employees_count_to", label: "إلى", type: "number" },
            ],
          },
          {
            label: "المساحة التخزينية",
            children: [
              { name: "storage_from", label: "من", type: "number" },
              { name: "storage_to", label: "إلى", type: "number" },
            ],
          },
          {
            name: "only_parents",
            label: "بدون ادارات فرعية",
            type: "checkbox",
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
              onClick={() => openCreateFormModal()}
            >
              إضافة نموذج جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
