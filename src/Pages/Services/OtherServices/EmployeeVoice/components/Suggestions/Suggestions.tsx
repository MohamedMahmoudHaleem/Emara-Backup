import { useCallback, useEffect, useMemo, useState } from "react";
import { Box, Button, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import ExportAsButton from "@Components/ExportAsButton";
import SectionTitle from "@Components/SectionTitle";
import StatusChip, { type StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import useToaster from "@utils/hooks/useSnackbar";

import {
  deleteEmployeeVoiceSuggestionService,
  getEmployeeVoiceSuggestionsService,
} from "@/services/employeeVoice";
import CreateSuggestionModal from "./CreateSuggestionModal";
import {
  type SuggestionRecord,
  type SuggestionsIndexResponse,
} from "./suggestions.types";

const statusValues: StatusType[] = [
  "urgent",
  "normal",
  "under_review",
  "pending",
  "completed",
  "approved",
  "rejected",
  "presence",
  "coming",
];

function isKnownStatus(value?: string): value is StatusType {
  if (!value) {
    return false;
  }

  return statusValues.includes(value as StatusType);
}

export default function Suggestions() {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">(
    "create"
  );
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<
    number | null
  >(null);
  const [selectedSuggestionCanEdit, setSelectedSuggestionCanEdit] =
    useState(false);
  const [deleteSuggestionId, setDeleteSuggestionId] = useState<number | null>(
    null
  );

  const { data, isLoading, isFetching, isError } =
    useQuery<SuggestionsIndexResponse>({
      queryKey: ["employee-voice-suggestions", currentPage, searchText],
      queryFn: () =>
        getEmployeeVoiceSuggestionsService({
          page: currentPage,
          search: searchText || undefined,
        }),
      placeholderData: (previousData) => previousData,
    });

  useEffect(() => {
    if (!isError) {
      return;
    }

    toast.error({
      title: "حدث خطأ ما",
      msg: "تعذر تحميل المبادرات. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const suggestions = data?.data ?? [];
  const meta = data?.meta;

  const totalPages = meta?.last_page ?? 1;
  const totalItems = meta?.total ?? suggestions.length;
  const perPage = meta?.per_page ?? (suggestions.length || 10);

  const deleteSuggestion = useMutation({
    mutationFn: async () => {
      if (!deleteSuggestionId) {
        return;
      }

      return await deleteEmployeeVoiceSuggestionService({
        id: deleteSuggestionId,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف المبادرة بنجاح.",
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-suggestions"],
      });
      setDeleteSuggestionId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ ما",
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
    []
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "رقم الطلب" },
      { key: "created_at.human", label: "تاريخ الطلب" },
      { key: "title", label: "عنوان المبادرة" },
      { key: "type.label", label: "نوع المبادرة" },
      {
        key: "status.value",
        label: "حالة الطلب",
        renderValue: (row: Record<string, any>) => {
          const suggestion = row as SuggestionRecord;
          return renderStatusChip(
            suggestion.status?.value,
            suggestion.status?.label
          );
        },
      },
      {
        key: "actions",
        label: "الإجراءات",
        renderValue: (row: Record<string, any>) => {
          const suggestion = row as SuggestionRecord;
          return (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {suggestion.actions?.is_viewable ? (
                <IconButton
                  onClick={() => handleOpenModal("view", suggestion)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/eye.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}
              {suggestion.actions?.is_editable ? (
                <IconButton
                  onClick={() => handleOpenModal("edit", suggestion)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}

              {suggestion.actions?.is_deletable ? (
                <IconButton
                  onClick={() =>
                    typeof suggestion.id === "number" &&
                    setDeleteSuggestionId(suggestion.id)
                  }
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/delete.svg"
                    color="#F04438"
                  />
                </IconButton>
              ) : null}
            </Box>
          );
        },
      },
    ],
    [renderStatusChip, handleOpenModal]
  );

  const isTableLoading = isLoading || isFetching;

  const handleSearchChange = (value: string) => {
    setSearchText(value);
    setCurrentPage(1);
  };

  return (
    <Box>
      <SectionTitle
        title="تقديم مبادرة"
        description="شاركنا أفكارك ومقترحاتك لتحسين بيئة العمل والخدمات"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={() => handleOpenModal("create")}
          >
            طلب مبادرة جديدة
          </Button>
        }
      />
      <CustomTable
        title="طلبات المبادرات"
        columns={columns}
        rows={suggestions}
        isLoading={isTableLoading}
        hasPagination
        totalPagesCount={totalPages}
        totalItems={totalItems}
        perPage={perPage}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        searchText={searchText}
        setSearchText={handleSearchChange}
        filters={"filters"}
        buttons={
          <>
            <ExportAsButton />
            <Button
              sx={{
                bgcolor: "#0D121C",
                color: "#fff",
                minWidth: "fit-content",
              }}
            >
              <SvgColor
                src="/assets/images/icons/download.svg"
                color="#fff"
                width={15.5}
              />
              تحميل كشف طلبات المبادرات
            </Button>
          </>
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
