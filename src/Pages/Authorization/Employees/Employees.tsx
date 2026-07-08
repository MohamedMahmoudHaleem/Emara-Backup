import CustomTable from "@/Components/CustomTable/CustomTable";
import { getEmployeesService } from "@/services/authorization";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { IEmployee } from "./employee.type";
import ShowEmployeeModal from "./ShowEmployee/ShowEmployeeModal";
import { IconButton } from "@mui/material";
import { SvgColor } from "@/Components/SvgColor";
import BreadCrumbs from "@/Components/BreadCrumbs";
import SectionTitle from "@/Components/SectionTitle";

export default function Employees() {
  const [currentPage, setCurrentPage] = useState(1);

  const [employeeModalOpen, setEmployeeModalOpen] = useState<{
    open: boolean;
    employee?: IEmployee | null;
    isEditing?: boolean;
  }>({ open: false });

  const openEmployeeModal = (data?: IEmployee, isEditing?: boolean) =>
    setEmployeeModalOpen({ open: true, employee: data, isEditing });

  const handleCloseModal = () => setEmployeeModalOpen({ open: false });

  const openEditMode = () =>
    setEmployeeModalOpen((prev) => ({ ...prev, isEditing: true }));

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getEmployeesService({
        page: currentPage,
      }),
    queryKey: ["get-employees", currentPage],
  });

  return (
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الأدوار والصلاحيات" },
          { name: "الموظفين" },
        ]}
      />

      <SectionTitle
        title="الموظفين"
        description="تحديد الادوار للموظفين."
        sx={{ my: 5 }}
      />

      <CustomTable
        isLoading={isLoading}
        rows={data?.data || []}
        columns={[
          { key: "id", label: "الرقم" },
          { key: "name", label: "الاسم" },
          { key: "email", label: "البريد الالكتروني" },
          { key: "role.name", label: "الدور" },
          {
            key: "actions",
            label: "الإجراءات",
            renderValue: (row: any) => {
              return (
                <>
                  {row?.abilities?.update && (
                    <IconButton
                      onClick={() => {
                        openEmployeeModal(row);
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
                        openEmployeeModal(row, true);
                      }}
                    >
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/edit.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                </>
              );
            },
          },
        ]}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
      />

      <ShowEmployeeModal
        open={
          employeeModalOpen?.employee?.id && employeeModalOpen
            ? employeeModalOpen
            : { open: false }
        }
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />
    </>
  );
}
