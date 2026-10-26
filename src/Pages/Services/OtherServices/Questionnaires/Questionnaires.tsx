import StatusChip, { StatusType } from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteQuestionnaireService,
  getQuestionnairesService,
} from "@/services/questionnaires";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import QuestionnairesCharts from "./QuestionnairesCharts/QuestionnairesCharts";
import { IQuestionnaire } from "./types/questionnaires.type";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

const countCards = {
  total: {
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  rejected: {
    title: "الطلبات المرفوضة",
    icon: "/assets/images/icons/cancel-circle.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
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
      invalidateChartQueries(queryClient, "questionnaires");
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
        <SectionTitle title="تقديم ومتابعة طلبات الاستبيانات" />
        <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
          {Object.entries(countCards).map(([key, item]) => (
            <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
              <CustomCard
                count={data?.data?.counts?.[key] || 0}
                title={item.title}
                icon={item.icon}
                isLoading={isLoading}
                iconColor={item?.iconColor}
                iconBgColor={item?.iconBgColor}
              />
            </Grid>
          ))}
        </Grid>
      </Box>
      <QuestionnairesCharts />
      <Box>
        <CustomTable
          emptyState={{
            title: "لا توجد استبيانات حتى الآن",
            subtitle: "لم تقم بإضافة أي استبيان بعد. يُمكنك إضافة طلب جديد من هنا",
          }}
          isLoading={isLoading}
          title="الطلبات"
          columns={[
            { key: "id", label: "رقم الطلب" },
            { key: "created_at", label: "تاريخ الطلب" },
            { key: "title", label: "عنوان الإستبيان" },
            { key: "status", label: "حالة الإستبيان" },
            {
              key: "actions",
              label: "الإجراءات",
              sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
              renderValue: (row: any) => {
                return (
                  <Stack direction="row" gap={1}>
                    {row?.actions?.is_viewable && (
                      <IconButton
                        onClick={() =>
                          navigate(
                            `/services/other-services/questionnaires/${row.id}`,
                          )
                        }
                        sx={{ width: "32px", height: "32px" }}
                      >
                        <img src="/assets/images/icons/eye.svg" />
                      </IconButton>
                    )}
                    {row?.actions?.is_editable && (
                      <IconButton
                        onClick={() =>
                          navigate(
                            `/services/other-services/questionnaires/${row.id}/edit`,
                          )
                        }
                        sx={{ width: "32px", height: "32px" }}
                      >
                        <img src="/assets/images/icons/edit.svg" />
                      </IconButton>
                    )}
                    {row?.actions?.is_deletable && (
                      <IconButton
                        onClick={() => handleDeleteRequest(row?.id)}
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
          rows={data?.data?.questionnaires?.map(
            (questionnaire: IQuestionnaire) => ({
              id: questionnaire.id,
              created_at: formatLocalDate(questionnaire.created_at),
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
          totalItems={data?.meta?.total}
          perPage={data?.meta?.per_page}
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
              permissions={"questionnaires.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => navigate("create")}
              >
                إضافة طلب جديد
              </Button>
            </AuthorizationBoundary>
          }
        />
      </Box>

      <DeleteDialogue
        open={openDeleteModal}
        close={handleCloseDeleteModal}
         onDelete={handleConfirmDelete}
      />
    </>
  );
}
