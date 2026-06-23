import BreadCrumbs from "@/Components/BreadCrumbs";
import CustomTable from "@/Components/CustomTable/CustomTable";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import { deleteRoleService, getRolesService } from "@/services/authorization";
import { Button, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CreateRoleModal from "./components/CreateRoleModal";
import DeleteDialogue from "@/Components/DeleteDialogue";
import useToaster from "@/utils/hooks/useSnackbar";
import { IRole } from "./types/role.type";
import ShowRoleModal from "./components/ShowHallReservation/ShowRoleModal";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

export default function Roles() {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setOpenDeleteModal] = useState<number | null>(null);

  const [roleModalOpen, setRoleModalOpen] = useState<{
    open: boolean;
    role?: IRole | null;
    isEditing?: boolean;
  }>({ open: false });

  const openRoleModal = (data?: IRole, isEditing?: boolean) =>
    setRoleModalOpen({ open: true, role: data, isEditing });

  const handleCloseModal = () => setRoleModalOpen({ open: false });

  const handleDeleteRole = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteRole = useMutation({
    mutationFn: async () => {
      if (deleteModalOpen)
        return await deleteRoleService({ id: deleteModalOpen });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-roles"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف الدور.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getRolesService({
        page: currentPage,
      }),
    queryKey: ["get-roles", currentPage],
  });

  return (
    <div>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الأدوار والصلاحيات" },
          { name: "الأدوار" },
        ]}
      />

      <SectionTitle
        title="الأدوار"
        description="تحديد الادوار و للمستخدمين."
        sx={{ my: 5 }}
        button={
          <AuthorizationBoundary
            isElement
            permissions={"authorization.roles.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => openRoleModal()}
            >
              إضافة دور
            </Button>
          </AuthorizationBoundary>
        }
      />

      <CustomTable
        isLoading={isLoading}
        columns={[
          { key: "id", label: "الرقم" },
          { key: "name", label: "الاسم" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row: any) => {
              return (
                <>
                  {row?.abilities?.view && (
                    <IconButton
                      onClick={() => {
                        openRoleModal(row);
                      }}
                    >
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/eye.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                  {row?.abilities?.update && (
                    <IconButton
                      onClick={() => {
                        openRoleModal(row, true);
                      }}
                    >
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/edit.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                  {row?.abilities?.delete && (
                    <IconButton onClick={() => handleDeleteRole(row?.id)}>
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/delete.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                </>
              );
            },
          },
        ]}
        rows={data?.data || []}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
      />

      <CreateRoleModal
        open={roleModalOpen?.open && !roleModalOpen?.role}
        onClose={handleCloseModal}
      />
      <ShowRoleModal
        open={
          roleModalOpen?.role?.id && roleModalOpen
            ? roleModalOpen
            : { open: false }
        }
        onClose={handleCloseModal}
      />

      <DeleteDialogue
        open={!!deleteModalOpen}
        close={handleCloseDeleteModal}
        title="حذف الدور"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الدور؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteRole.mutate}
      />
    </div>
  );
}
