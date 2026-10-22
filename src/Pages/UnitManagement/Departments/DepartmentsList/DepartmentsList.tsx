import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import SettingsButton from "@/Components/SettingsButton";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteDepartmentService,
  getDepartmentsService,
} from "@/services/department";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useHasPermission from "@/utils/hooks/useHasPermission";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IDepartment } from "../department.type";
import DepartmentCreateModal from "../DepartmentForms/DepartmentCreateModal";
import DepartmentEditModal from "../DepartmentForms/DepartmentsUpdate/DepartmentEditModal";

const departmentsCounts = [
  {
    key: "total_departments",
    title: "إجمالى الإدارات",
    icon: "/assets/images/icons/manage/department.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "total_users",
    title: "إجمالى الموظفين",
    icon: "/assets/images/icons/users.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "recently_added_users",
    title: "الموظفون المُضافون حديثًا",
    icon: "/assets/images/icons/addUser.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function DepartmentsList() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const toast = useToaster();
  const hasPermission = useHasPermission();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [openCreateModal, setOpenCreateModal] = useState<{
    open: boolean;
    department?: IDepartment;
  }>({ open: false });

  const closeCreateModal = () => setOpenCreateModal({ open: false });
  const openCreateDepartmentModal = ({
    department,
  }: { department?: IDepartment } = {}) => {
    return setOpenCreateModal({
      open: true,
      department,
    });
  };
  const [openEditModal, setOpenEditModal] = useState<{
    open: boolean;
    department?: IDepartment;
  }>({ open: false });

  const closeEditModal = () => setOpenEditModal({ open: false });
  const openEditDepartmentModal = ({
    department,
  }: { department?: IDepartment } = {}) => {
    return setOpenEditModal({
      open: true,
      department,
    });
  };

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteDepartment = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteDepartmentService({
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-departments"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف هذه الإدارة من الهيكل التنظيمي",
      });

      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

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

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {departmentsCounts.map((item) => (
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

      <DepartmentCreateModal
        open={openCreateModal?.open}
        onClose={closeCreateModal}
        department={openCreateModal?.department}
      />

      <DepartmentEditModal
        open={openEditModal?.open}
        onClose={closeEditModal}
        department={openEditModal?.department}
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteDepartment.mutate}
        title="حذف الإدارة"
        subtitle="هل أنت متأكد من حذف هذه الإدارة؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        emptyState={{
          title: "لا توجد إدارات حتى الآن",
          subtitle:
            "لم تقم بإضافة أي إدارة بعد. يُمكنك إضافة إدارة جديدة من هنا",
        }}
        title="الإدارات"
        columns={[
          { key: "name", label: "اسم الإدارة" },
          { key: "manager.name", label: "رئيس الإدارة" },
          { key: "employees_count", label: "عدد الموظفين" },
          {
            key: "children",
            label: "الإدارات الفرعية",
            renderValue: (row) => {
              const children: IDepartment[] = row?.children ?? [];

              if (!children.length) return <Typography>-</Typography>;

              const visibleChildren = children.slice(0, 2);
              const remainingCount = children.length - visibleChildren.length;

              return (
                <Stack direction="row" gap={1} flexWrap="wrap">
                  {visibleChildren.map((child) => (
                    <Chip
                      key={child.id}
                      label={child.name}
                      size="small"
                      sx={{
                        bgcolor: "#F3F4F6",
                        border: "1px solid #E5E7EB",
                        borderRadius: "4px",
                        color: "#384250",
                      }}
                    />
                  ))}
                  {remainingCount > 0 && (
                    <Chip
                      label={`+${remainingCount}`}
                      size="small"
                      title={children
                        .slice(2)
                        .map((child) => child.name)
                        .join("، ")}
                      sx={{
                        bgcolor: "#F3F4F6",
                        border: "1px solid #E5E7EB",
                        borderRadius: "4px",
                        color: "#384250",
                      }}
                    />
                  )}
                </Stack>
              );
            },
          },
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
                {row?.abilities?.update &&
                  hasPermission("authorization.roles.view_any") && (
                    <IconButton
                      onClick={() =>
                        openEditDepartmentModal({
                          department: row as IDepartment,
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
                      ...(row?.abilities?.create &&
                      hasPermission?.("authorization.roles.view_any")
                        ? [
                            {
                              label: "إضافة إدارة فرعية",
                              icon: "/assets/images/icons/questionnaire/add.svg",
                              color: "#161616",
                              onClick: () =>
                                openCreateDepartmentModal({
                                  department: row as IDepartment,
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
                              loading: deleteDepartment?.isPending,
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
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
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
        ]}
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
              onClick={() => openCreateDepartmentModal()}
            >
              إضافة إدارة جديدة
            </Button>
          </AuthorizationBoundary>
        }
      />
    </Box>
  );
}
