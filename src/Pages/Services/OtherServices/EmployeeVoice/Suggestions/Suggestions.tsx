import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteSuggestionService,
  getSuggestionsService,
} from "@/services/employeeVoice/suggestions";
import { formatFilters } from "@/utils/helpers/formatFilters";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import StatusChip, { type StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useCallback, useEffect, useMemo, useState } from "react";
import CreateSuggestionModal from "./CreateSuggestionModal";
import SuggestionsCharts from "./SuggestionsCharts/SuggestionsCharts";
import {
  type SuggestionRecord,
  type SuggestionsIndexResponse,
} from "./suggestions.types";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

const statusValues: StatusType[] = [
  "urgent",
  "normal",
  "under_review",
  "pending",
  "completed",
  "approved",
  "rejected",
  "presence",
  "upcoming",
];

const requestCounts = {
  total: {
    title: "إجمالي المقترحات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  under_review: {
    title: "المقترحات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  completed: {
    title: "المقترحات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  rejected: {
    title: "المقترحات المرفوضة",
    icon: "/assets/images/icons/cancel-circle.svg",
    iconBgColor: "#FEF3F2",
    iconColor: "#B42318",
  },
};

function isKnownStatus(value?: string): value is StatusType {
  if (!value) {
    return false;
  }

  return statusValues.includes(value as StatusType);
}

export default function Suggestions() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [filters, setFilters] = useState<Record<string, any>>();
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">(
    "create",
  );
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<
    number | null
  >(null);
  const [selectedSuggestionCanEdit, setSelectedSuggestionCanEdit] =
    useState(false);
  const [deleteSuggestionId, setDeleteSuggestionId] = useState<number | null>(
    null,
  );

  const { data, isLoading, isFetching, isError } =
    useQuery<SuggestionsIndexResponse>({
      queryKey: ["employee-voice-suggestions", currentPage, filters],
      queryFn: () =>
        getSuggestionsService({
          page: currentPage,
          filters: formatFilters(filters),
        }),
      placeholderData: (previousData) => previousData,
    });

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل المبادرات. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const suggestions = data?.data?.suggestions ?? [];
  const meta = data?.meta;

  const totalPages = meta?.last_page ?? 1;
  const totalItems = meta?.total ?? suggestions.length;
  const perPage = meta?.per_page ?? (suggestions.length || 10);

  const deleteSuggestion = useMutation({
    mutationFn: async () => {
      if (!deleteSuggestionId) {
        return;
      }

      return await deleteSuggestionService({
        id: deleteSuggestionId,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-suggestions"],
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-counts"],
      });
      invalidateChartQueries(queryClient, "employee-voice-suggestions");
      setDeleteSuggestionId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر حذف المبادرة. حاول مرة أخرى.",
      });
    },
  });

  const renderStatusChip = useCallback((value?: string, label?: string) => {
    if (isKnownStatus(value)) {
      return <StatusChip status={value} text={label} />;
    }

    return label ?? value ?? "-";
  }, []);

  const handleOpenModal = useCallback(
    (mode: "create" | "edit" | "view", suggestion?: SuggestionRecord) => {
      setModalMode(mode);
      setSelectedSuggestionId(suggestion?.id ?? null);
      setSelectedSuggestionCanEdit(Boolean(suggestion?.actions?.is_editable));
      setModalOpen(true);
    },
    [],
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "رقم الطلب" },
      {
        key: "created_at.human",
        label: "تاريخ الطلب",
        renderValue: (row: Record<string, any>) =>
          formatLocalDate(row?.created_at),
      },
      { key: "title", label: "عنوان المبادرة" },
      { key: "type.label", label: "نوع المبادرة" },
      {
        key: "status.value",
        label: "حالة الطلب",
        renderValue: (row: Record<string, any>) => {
          const suggestion = row as SuggestionRecord;
          return renderStatusChip(
            suggestion.status?.value,
            suggestion.status?.label,
          );
        },
      },
      {
        key: "actions",
        label: "الإجراءات",
        sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
        renderValue: (row: Record<string, any>) => {
          const suggestion = row as SuggestionRecord;
          return (
            <Stack direction="row" gap={1}>
              {suggestion.actions?.is_viewable && (
                <IconButton
                  onClick={() => handleOpenModal("view", suggestion)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/eye.svg" />
                </IconButton>
              )}
              {suggestion.actions?.is_editable && (
                <IconButton
                  onClick={() => handleOpenModal("edit", suggestion)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/edit.svg" />
                </IconButton>
              )}

              {suggestion.actions?.is_deletable && (
                <IconButton
                  onClick={() =>
                    typeof suggestion.id === "number" &&
                    setDeleteSuggestionId(suggestion.id)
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
          );
        },
      },
    ],
    [renderStatusChip, handleOpenModal],
  );

  const isTableLoading = isLoading || isFetching;

  return (
    <Box>
      <SectionTitle title="تقديم ومتابعة طلبات الاقتراحات والمبادرات" />
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(requestCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={key}>
            <CustomCard
              count={data?.data?.counts?.[key as keyof typeof requestCounts] ?? 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>
      <SuggestionsCharts />
      <CustomTable
        emptyState={{
          title: "لا توجد اقتراحات أو مبادرات حتى الآن",
          subtitle: "لم تقم بإضافة أي اقتراح أو مبادرة بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title="الطلبات"
        columns={columns}
        rows={suggestions}
        isLoading={isTableLoading}
        hasPagination
        totalPagesCount={totalPages}
        totalItems={totalItems}
        perPage={perPage}
        page={currentPage}
        handlePageChange={setCurrentPage}
        filtersValue={filters}
        setFiltersValue={setFilters}
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
          {
            type: "select",
            label: "نوع الاقتراح",
            name: "type",
            options: enums?.employee_voice?.suggestions?.type,
          },
          {
            type: "select",
            label: "حالة الطلب",
            name: "status",
            options: enums?.employee_voice?.status,
          },
        ]}
        buttons={
          <AuthorizationBoundary isElement permissions={"suggestions.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => handleOpenModal("create")}
            >
              إضافة طلب جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <CreateSuggestionModal
        open={modalOpen}
        mode={modalMode}
        suggestionId={selectedSuggestionId}
        canEdit={selectedSuggestionCanEdit}
        onSwitchToEdit={() => setModalMode("edit")}
        onClose={() => {
          setModalOpen(false);
          setModalMode("create");
          setSelectedSuggestionId(null);
          setSelectedSuggestionCanEdit(false);
        }}
      />
      <DeleteDialogue
        open={Boolean(deleteSuggestionId)}
        close={() => setDeleteSuggestionId(null)}
        title="حذف طلب المبادرة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذه المبادرة؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteSuggestion.mutateAsync}
        loading={deleteSuggestion.isPending}
      />
    </Box>
  );
}
