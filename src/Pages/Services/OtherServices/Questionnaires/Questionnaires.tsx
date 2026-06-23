import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import SectionTitle from "@Components/SectionTitle";
import { Box, Button, Grid, IconButton } from "@mui/material";

import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteQuestionnaireService,
  exportQuestionnairesService,
  getQuestionnairesService,
} from "@/services/questionnaires";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { IQuestionnaire } from "./types/questionnaires.type";

const countCards = {
  total: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/check-circle.svg",
  },
};

export default function Questionnaires() {
  const toast = useToaster();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [currentPage, setCurrentPage] = useState(1);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const handleDeleteRequest = (id: number) => {
    setOpenDeleteModal(true);
    setDeleteId(id);
  };

  const handleConfirmDelete = () => {
    deleteQuestionnaire.mutateAsync(deleteId as number);
  };

  const handleCloseDeleteModal = () => {
    setOpenDeleteModal(false);
    setDeleteId(null);
  };

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getQuestionnairesService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-questionnaires", currentPage, q, filters],
  });

  const deleteQuestionnaire = useMutation({
    mutationFn: async (id: number) => {
      return await deleteQuestionnaireService({ id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-questionnaires"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف الإستبيان بنجاح.",
      });
      setOpenDeleteModal(false);
      setDeleteId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "حدث خطأ غير متوقع أثناء حذف الإستبيان.",
      });
      setOpenDeleteModal(false);
      setDeleteId(null);
    },
  });
  return (
    <>
      <Box>
        <Box sx={{ mb: 4 }}>
          <BreadCrumbs
            crumbs={[
              { name: "الرئيسية", path: "/" },
              { name: "الخدمات" },
              { name: "خدمات أخرى" },
              { name: "الإستبيانات" },
            ]}
          />
        </Box>

        <SectionTitle
          title="الإستبيانات"
          description="تابع و أضف الإستبيانات الخاصة بك"
          button={
            <AuthorizationBoundary
              isElement
              permissions={"questionnaires.create"}
            >
              <Button
                component={Link}
                to="create"
                variant="contained"
                startIcon={
                  <SvgColor width={20} src="/assets/images/icons/plus.svg" />
                }
              >
                طلب استبيان جديد
              </Button>
            </AuthorizationBoundary>
          }
        />

        <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
          {Object.entries(countCards).map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
              <CustomCard
                count={data?.data?.counts?.[key]}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
              />
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box>
        <CustomTable
          isLoading={isLoading}
          title="كشف طلبات الإستبيانات"
          columns={[
            { key: "id", label: "رقم الطلب" },
            { key: "created_at", label: "تاريخ الطلب" },
            { key: "title", label: "عنوان الإستبيان" },
            { key: "status", label: "حالة الإستبيان" },
            {
              key: "actions",
              label: "الإجراءات",
              renderValue: (row: any) => {
                const canView = row.actions?.is_viewable;
                const canEdit = row.actions?.is_editable;
                const canDelete = row.actions?.is_deletable;

                return (
                  <>
                    {canView ? (
                      <IconButton
                        type="button"
                        onClick={() =>
                          navigate(
                            `/services/other-services/questionnaires/${row.id}`,
                          )
                        }
                      >
                        <SvgColor
                          width={18}
                          src="/assets/images/icons/eye.svg"
                          color="black"
                        />
                      </IconButton>
                    ) : null}
                    {canEdit ? (
                      <IconButton
                        type="button"
                        onClick={() =>
                          navigate(
                            `/services/other-services/questionnaires/${row.id}/edit`,
                          )
                        }
                      >
                        <SvgColor
                          width={18}
                          src="/assets/images/icons/edit.svg"
                          color="black"
                        />
                      </IconButton>
                    ) : null}
                    {canDelete ? (
                      <IconButton
                        type="button"
                        onClick={() => handleDeleteRequest(row?.id)}
                      >
                        <SvgColor
                          width={18}
                          src="/assets/images/icons/delete.svg"
                          color="black"
                        />
                      </IconButton>
                    ) : null}
                  </>
                );
              },
            },
          ]}
          rows={data?.data?.questionnaires?.map(
            (questionnaire: IQuestionnaire) => ({
              id: questionnaire.id,
              created_at: questionnaire.created_at.human,
              title: questionnaire.title,
              status: (
                <StatusChip
                  status={questionnaire?.status?.value as StatusType}
                />
              ),
              statusValue: questionnaire.status?.value,
              actions: questionnaire.actions,
            }),
          )}
          hasPagination
          page={1}
          handlePageChange={setCurrentPage}
          totalPagesCount={data?.meta?.last_page}
          hasSearch
          searchText={search}
          setSearchText={setSearch}
          filters={[
            {
              type: "text",
              name: "title",
              label: "عنوان الاستبيان",
            },
            {
              type: "date-range",
              label: "تاريخ الطلب",
              children: [
                { name: "created_at_from", label: "من" },
                { name: "created_at_to", label: "إلى" },
              ],
            },
            {
              name: "status",
              label: "حالة الطلب",
              type: "select",
              options: enums?.questionnaires?.status,
            },
          ]}
          setFiltersValue={setFilters}
          filtersValue={filters}
          buttons={
            <AuthorizationBoundary
              isElement
              permissions={"questionnaires.export"}
            >
              <ExportButton
                service={() =>
                  exportQuestionnairesService({
                    ...formatFilters(filters),
                    q,
                  })
                }
              />
            </AuthorizationBoundary>
          }
        />
      </Box>

      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف الإستبيان"
        subtitle="هل أنت متأكد من حذف هذا الإستبيان؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه."
        onDelete={handleConfirmDelete}
      />
    </>
  );
}
