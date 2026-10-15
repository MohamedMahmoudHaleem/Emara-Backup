import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import SectionTitle from "@/Components/SectionTitle";
import SettingsButton from "@/Components/SettingsButton";
import {
  exportEmployeesService,
  getEmployeesService,
  getRolesService,
  removeEmployeeRoleService,
} from "@/services/authorization";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import useHasPermission from "@/utils/hooks/useHasPermission";
import useToaster from "@/utils/hooks/useSnackbar";
import { Chip, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AddRoleModal from "./components/AddRoleModal";
import { IEmployee, IEmployeeRole } from "./employee.type";

type TModal = {
  type: "add-role" | "remove-role" | null;
  employee?: IEmployee | null;
  role?: IEmployeeRole | null;
};

export default function Employees() {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const nav = useNavigate();
  const hasPermission = useHasPermission();
  const canViewTemporaryRoles = hasPermission(
    "admin.employees.temporary_role_assignments.view_any",
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState<string>("");
  const q = useDebounce(search);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [modal, setModal] = useState<TModal>({ type: null });
  const closeModal = () => setModal((prev) => ({ ...prev, type: null }));

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getEmployeesService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-employees", currentPage, q, filters],
  });

  const { mutateAsync: removeRole, isPending: isRemovingRole } = useMutation({
    mutationFn: async () => {
      if (modal?.employee?.id && modal?.role?.id)
        return await removeEmployeeRoleService({
          id: modal.employee.id,
          roleId: modal.role.id,
        });
    },
    // responds with 204 (no content), so a resolved request means success
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-employees"] });
      toast.success({
        title: "تمت إزالة الدور بنجاح",
        msg: "تمت إزالة الدور من الموظف.",
      });
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <>
      <SectionTitle title="الاطلاع على بيانات الموظفون" />

      <CustomTable
        title="الموظفون"
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        filters={[
          {
            type: "async-select",
            label: "الدور",
            name: "role_id",
            getOptionLabel: (option: any) => option.name,
            getOptionKey: (option: any) => option.id,
            service: getRolesService as any,
          },
        ]}
        filtersValue={filters}
        setFiltersValue={setFilters}
        buttons={
          <ExportButton
            service={() =>
              exportEmployeesService({ q, ...formatFilters(filters) })
            }
          />
        }
        emptyState={{
          title: "لا يوجد موظفون حتى الآن",
          subtitle: "لم تتم إضافة أي موظف بعد",
        }}
        isLoading={isLoading}
        rows={data?.data || []}
        columns={[
          {
            key: "id",
            label: "الرقم",
            renderValue: (row) => <Typography>#{row?.id}</Typography>,
          },
          { key: "name", label: "الاسم" },
          {
            key: "email",
            label: "البريد الإلكتروني",
            renderValue: (row) => (
              <Typography noWrap sx={{ maxWidth: "240px" }} title={row?.email}>
                {row?.email || "-"}
              </Typography>
            ),
          },
          {
            key: "roles",
            label: "الأدوار",
            renderValue: (row) =>
              row?.roles?.length ? (
                <Stack gap={1} alignItems="flex-start">
                  {row.roles.map((role: IEmployeeRole) => (
                    <Chip
                      key={role.id}
                      label={role.name}
                      size="small"
                      sx={{
                        bgcolor: "#F3F4F6",
                        border: "1px solid #E5E7EB",
                        borderRadius: "4px",
                        color: "#384250",
                      }}
                      {...(row?.abilities?.update && {
                        onDelete: () =>
                          setModal({
                            type: "remove-role",
                            employee: row as IEmployee,
                            role,
                          }),
                      })}
                    />
                  ))}
                </Stack>
              ) : (
                <Typography>-</Typography>
              ),
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => {
              const menuItems = [
                ...(row?.abilities?.update
                  ? [
                      {
                        label: "إضافة دور",
                        icon: "/assets/images/icons/plus-circle.svg",
                        onClick: () =>
                          setModal({
                            type: "add-role",
                            employee: row as IEmployee,
                          }),
                      },
                    ]
                  : []),
                ...(canViewTemporaryRoles
                  ? [
                      {
                        label: "الصلاحيات المؤقتة",
                        icon: "/assets/images/icons/eye.svg",
                        onClick: () =>
                          nav(
                            `/authorization/employees/${row?.id}/temporary-roles`,
                          ),
                      },
                    ]
                  : []),
              ];

              return menuItems.length ? (
                <SettingsButton
                  btnSx={{
                    width: "32px",
                    height: "32px",
                    "& img": { transform: "rotate(90deg)" },
                  }}
                  menuItems={menuItems}
                />
              ) : (
                <Typography>-</Typography>
              );
            },
          },
        ]}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
      />

      <AddRoleModal
        open={modal.type === "add-role"}
        employee={modal.employee}
        onClose={closeModal}
      />

      <DeleteDialogue
        open={modal.type === "remove-role"}
        close={closeModal}
        title="إزالة الدور"
        subtitle={`هل أنت متأكد من إزالة دور "${modal?.role?.name ?? ""}" من ${modal?.employee?.name ?? ""}؟`}
        btnText="إزالة"
        loading={isRemovingRole}
        onDelete={async () => {
          await removeRole().catch(() => {});
        }}
      />
    </>
  );
}
