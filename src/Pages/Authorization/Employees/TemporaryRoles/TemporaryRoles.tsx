import CustomTable from "@/Components/CustomTable/CustomTable";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import {
  deleteTemporaryRoleService,
  getTemporaryRolesService,
} from "@/services/authorization";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, Chip, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ITemporaryRole } from "../employee.type";
import TemporaryRoleModal from "./TemporaryRoleModal";

type TModal = {
  type: "form" | "delete" | null;
  temporaryRole?: ITemporaryRole | null;
};

const formatDate = (value?: string) =>
  value ? format(new Date(value), "d/M/yyyy") : "-";

export default function TemporaryRoles() {
  const { employeeId } = useParams();
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState<TModal>({ type: null });
  const closeModal = () => setModal((prev) => ({ ...prev, type: null }));

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTemporaryRolesService({
        employeeId: employeeId as string,
        page: currentPage,
      }),
    queryKey: ["get-temporary-roles", employeeId, currentPage],
    enabled: !!employeeId,
  });

  const { mutateAsync: deleteTemporaryRole, isPending: isDeleting } =
    useMutation({
      mutationFn: async () => {
        if (employeeId && modal?.temporaryRole?.id)
          return await deleteTemporaryRoleService({
            employeeId,
            id: modal.temporaryRole.id,
          });
      },
      // may respond with 204 (no content), so a resolved request means success
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["get-temporary-roles"] });
        toast.success({
          title: "تم الحذف بنجاح",
          msg: "تم حذف الصلاحية المؤقتة.",
        });
      },
      onError: () => {
        toast.error({ msg: "حدث خطأ غير متوقع" });
      },
    });

  const addButton = (
    <AuthorizationBoundary
      isElement
      permissions={"admin.employees.temporary_role_assignments.create"}
    >
      <Button
        variant="contained"
        onClick={() => setModal({ type: "form", temporaryRole: null })}
        startIcon={
          <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
        }
      >
        إضافة صلاحية مؤقتة
      </Button>
    </AuthorizationBoundary>
  );

  return (
    <>
      <SectionTitle title="الاطلاع على الصلاحيات المؤقتة للموظف" />

      <CustomTable
        title="الصلاحيات المؤقتة"
        buttons={addButton}
        emptyState={{
          title: "لا توجد صلاحيات مؤقتة حتى الآن",
          subtitle: "لم تتم إضافة أي صلاحية مؤقتة لهذا الموظف بعد",
        }}
        isLoading={isLoading}
        rows={data?.data || []}
        columns={[
          {
            key: "role",
            label: "الدور",
            renderValue: (row) =>
              row?.role?.name ? (
                <Chip
                  label={row.role.name}
                  size="small"
                  sx={{
                    bgcolor: "#F3F4F6",
                    border: "1px solid #E5E7EB",
                    borderRadius: "4px",
                    color: "#384250",
                  }}
                />
              ) : (
                <Typography>-</Typography>
              ),
          },
          {
            key: "started_at",
            label: "تاريخ بداية الصلاحية",
            renderValue: (row) => (
              <Typography>{formatDate(row?.started_at?.string)}</Typography>
            ),
          },
          {
            key: "ended_at",
            label: "تاريخ نهاية الصلاحية",
            renderValue: (row) => (
              <Typography>{formatDate(row?.ended_at?.string)}</Typography>
            ),
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      setModal({
                        type: "form",
                        temporaryRole: row as ITemporaryRole,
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
                      setModal({
                        type: "delete",
                        temporaryRole: row as ITemporaryRole,
                      })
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
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
      />

      <TemporaryRoleModal
        open={modal.type === "form"}
        employeeId={employeeId}
        temporaryRole={modal.temporaryRole}
        onClose={closeModal}
      />

      <DeleteDialogue
        open={modal.type === "delete"}
        close={closeModal}
        title="حذف الصلاحية المؤقتة"
        subtitle={`هل أنت متأكد من حذف الصلاحية المؤقتة "${modal?.temporaryRole?.role?.name ?? ""}"؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه`}
        loading={isDeleting}
        onDelete={async () => {
          await deleteTemporaryRole().catch(() => {});
        }}
      />
    </>
  );
}
