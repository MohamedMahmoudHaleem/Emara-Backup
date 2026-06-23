import { Box, Button, IconButton } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import StatusChip, { type StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import useToaster from "@utils/hooks/useSnackbar";

import ExportButton from "@/Components/ExportButton";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  deleteComplaintService,
  exportComplaintsService,
  getComplaintsService,
} from "@/services/employeeVoice/complaints";
import { formatFilters } from "@/utils/helpers/formatFilters";
import ComplaintModal from "./CreateComplaintModal";
import {
  type ComplaintRecord,
  type ComplaintsIndexResponse,
} from "./complain.types";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";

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

function isKnownStatus(value?: string): value is StatusType {
  if (!value) {
    return false;
  }

  return statusValues.includes(value as StatusType);
}

export default function Complain() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [filters, setFilters] = useState<Record<string, any>>();
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">(
    "create",
  );
  const [selectedComplaintId, setSelectedComplaintId] = useState<number | null>(
    null,
  );
  const [selectedComplaintCanEdit, setSelectedComplaintCanEdit] =
    useState(false);
  const [deleteComplaintId, setDeleteComplaintId] = useState<number | null>(
    null,
  );

  const { data, isLoading, isFetching, isError } =
    useQuery<ComplaintsIndexResponse>({
      queryKey: ["employee-voice-complaints", currentPage, filters],
      queryFn: () =>
        getComplaintsService({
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
      msg: "تعذر تحميل طلبات الشكاوى. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const complaints = data?.data ?? [];
  const meta = data?.meta;

  const totalPages = meta?.last_page ?? 1;
  const totalItems = meta?.total ?? complaints.length;
  const perPage = meta?.per_page ?? (complaints.length || 10);

  const deleteComplaint = useMutation({
    mutationFn: async () => {
      if (!deleteComplaintId) {
        return;
      }

      return await deleteComplaintService({
        id: deleteComplaintId,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف الشكوى بنجاح.",
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-complaints"],
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-counts"],
      });
      setDeleteComplaintId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر حذف الشكوى. حاول مرة أخرى.",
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
    (mode: "create" | "edit" | "view", complaint?: ComplaintRecord) => {
      setModalMode(mode);
      setSelectedComplaintId(complaint?.id ?? null);
      setSelectedComplaintCanEdit(Boolean(complaint?.actions?.is_editable));
      setModalOpen(true);
    },
    [],
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "رقم الطلب" },
      { key: "created_at.human", label: "تاريخ الطلب" },
      { key: "title", label: "عنوان الشكوى" },
      { key: "type.label", label: "نوع الشكوى" },
      {
        key: "priority.value",
        label: "مستوى الأهمية",
        renderValue: (row: Record<string, any>) => {
          const complaint = row as ComplaintRecord;
          return renderStatusChip(
            complaint.priority?.value,
            complaint.priority?.label,
          );
        },
      },
      {
        key: "status.value",
        label: "حالة الطلب",
        renderValue: (row: Record<string, any>) => {
          const complaint = row as ComplaintRecord;
          return renderStatusChip(
            complaint.status?.value,
            complaint.status?.label,
          );
        },
      },
      {
        key: "actions",
        label: "الإجراءات",
        renderValue: (row: Record<string, any>) => {
          const complaint = row as ComplaintRecord;
          return (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {complaint.actions?.is_viewable ? (
                <IconButton
                  onClick={() => handleOpenModal("view", complaint)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/eye.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}
              {complaint.actions?.is_editable ? (
                <IconButton
                  onClick={() => handleOpenModal("edit", complaint)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}

              {complaint.actions?.is_deletable ? (
                <IconButton
                  onClick={() =>
                    typeof complaint.id === "number" &&
                    setDeleteComplaintId(complaint.id)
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
    [renderStatusChip, handleOpenModal],
  );

  const isTableLoading = isLoading || isFetching;

  return (
    <Box>
      <SectionTitle
        title="تقديم شكوى"
        description="يُمكنك إبلغنا عن أى مشكلة أو صعوبة تواجهك"
        button={
          <AuthorizationBoundary isElement permissions={"complaints.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => handleOpenModal("create")}
            >
              طلب شكوى جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
      <CustomTable
        title="كشف طلبات الشكاوى"
        columns={columns}
        rows={complaints}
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
            label: "نوع الشكوي",
            name: "type",
            options: enums?.employee_voice?.complaints?.type,
          },
          {
            type: "select",
            label: "مستوي الاهمية",
            name: "priority",
            options: enums?.employee_voice?.complaints?.priority,
          },
          {
            type: "select",
            label: "حالة الطلب",
            name: "status",
            options: enums?.employee_voice?.status,
          },
        ]}
        buttons={
          <AuthorizationBoundary isElement permissions={"complaints.export"}>
            <ExportButton
              service={() =>
                exportComplaintsService({
                  ...formatFilters(filters),
                })
              }
            />
          </AuthorizationBoundary>
        }
      />
      <ComplaintModal
        open={modalOpen}
        mode={modalMode}
        complaintId={selectedComplaintId}
        canEdit={selectedComplaintCanEdit}
        onSwitchToEdit={() => setModalMode("edit")}
        onClose={() => {
          setModalOpen(false);
          setModalMode("create");
          setSelectedComplaintId(null);
          setSelectedComplaintCanEdit(false);
        }}
      />
      <DeleteDialogue
        open={Boolean(deleteComplaintId)}
        close={() => setDeleteComplaintId(null)}
        title="حذف طلب الشكوى"
        subtitle="هل أنت متأكد من أنك تريد حذف هذه الشكوى؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteComplaint.mutateAsync}
        loading={deleteComplaint.isPending}
      />
    </Box>
  );
}
