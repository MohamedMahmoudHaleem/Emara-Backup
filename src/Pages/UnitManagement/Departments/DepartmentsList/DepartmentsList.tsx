import CustomTable from "@/Components/CustomTable/CustomTable";
import SectionTitle from "@/Components/SectionTitle";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { getDepartmentsService } from "@/services/department";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function DepartmentsList() {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getDepartmentsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-departments", currentPage, filters],
  });

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة الهيكل والتنظيم الإداري" />

      <CustomTable
        title="الطلبات"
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
                {/* {row?.abilities?.update && (
                  <IconButton
                    onClick={() => openMaintenanceRequestModal(row, true)}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )} */}
                {/* {row?.abilities?.delete && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" &&
                      handleDeleteRequest(row?.id)
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <SvgColor
                      src="/assets/images/icons/delete.svg"
                      color="black"
                      width={20}
                    />
                  </IconButton>
                )} */}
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
        // filters={[
        //   {
        //     type: "date-range",
        //     label: "تاريخ الطلب",
        //     children: [
        //       { name: "created_at_from", label: "من" },
        //       { name: "created_at_to", label: "إلى" },
        //     ],
        //   },
        //   {
        //     name: "type",
        //     label: "نوع الصيانة",
        //     type: "select",
        //     options: enums?.maintenance_requests?.type,
        //   },
        //   {
        //     name: "level",
        //     label: "مستوى الأهميه",
        //     type: "select",
        //     options: enums?.maintenance_requests?.level,
        //   },
        //   {
        //     name: "status",
        //     label: "حالة الطلب",
        //     type: "select",
        //     options: enums?.maintenance_requests?.status,
        //   },
        // ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary isElement permissions={"departments.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              // onClick={() => openMaintenanceRequestModal()}
            >
              إضافة إدارة جديدة
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
