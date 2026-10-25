import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { deleteRoleService, getRolesService } from "@/services/authorization";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RolesList() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const nav = useNavigate();

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setOpenDeleteModal] = useState<number | null>(null);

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
      <SectionTitle title="إدارة ومتابعة الأدوار" />

      <CustomTable
        emptyState={{
          title: "لا توجد أدوار حتى الآن",
          subtitle: "لم تقم بإضافة أي دور بعد. يُمكنك إضافة دور جديد من هنا",
        }}
        isLoading={isLoading}
        columns={[
          { key: "id", label: "الرقم" },
          { key: "name", label: "الاسم" },
          {
            key: "created_at.human",
            label: "تاريخ الإنشاء",
            renderValue: (row) =>
              row?.created_at?.string &&
              new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row: any) => {
              return (
                <Stack direction="row" gap={1}>
                  {row?.abilities?.view && (
                    <IconButton
                      onClick={() => nav(`/authorization/roles/${row?.id}`)}
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/eye.svg" />
                    </IconButton>
                  )}
                  {row?.abilities?.update && (
                    <IconButton
                      onClick={() =>
                        nav(`/authorization/roles/${row?.id}?edit=true`)
                      }
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/edit.svg" />
                    </IconButton>
                  )}
                  {row?.abilities?.delete && (
                    <IconButton
                      onClick={() => handleDeleteRole(row?.id)}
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
              );
            },
          },
        ]}
        rows={data?.data || []}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"authorization.roles.create"}
          >
            <Button
              component={Link}
              to="/authorization/roles/create"
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
            >
              إضافة دور جديد
            </Button>
          </AuthorizationBoundary>
        }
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
