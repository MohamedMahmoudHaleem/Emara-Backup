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
  deleteEmployeeVoiceInquiryService,
  getEmployeeVoiceInquiriesService,
} from "@/services/employeeVoice";
import CreateInquiryModal from "./CreateInquiryModal";
import {
  type InquiryRecord,
  type InquiriesIndexResponse,
} from "./inquiries.types";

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

export default function Inquiries() {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [currentPage, setCurrentPage] = useState(1);
  const [searchText, setSearchText] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">(
    "create"
  );
  const [selectedInquiryId, setSelectedInquiryId] = useState<number | null>(
    null
  );
  const [selectedInquiryCanEdit, setSelectedInquiryCanEdit] = useState(false);
  const [deleteInquiryId, setDeleteInquiryId] = useState<number | null>(null);

  const { data, isLoading, isFetching, isError } =
    useQuery<InquiriesIndexResponse>({
      queryKey: ["employee-voice-inquiries", currentPage, searchText],
      queryFn: () =>
        getEmployeeVoiceInquiriesService({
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
      msg: "تعذر تحميل الاقتراحات. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const inquiries = data?.data ?? [];
  const meta = data?.meta;

  const totalPages = meta?.last_page ?? 1;
  const totalItems = meta?.total ?? inquiries.length;
  const perPage = meta?.per_page ?? (inquiries.length || 10);

  const deleteInquiry = useMutation({
    mutationFn: async () => {
      if (!deleteInquiryId) {
        return;
      }

      return await deleteEmployeeVoiceInquiryService({
        id: deleteInquiryId,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف الاقتراح بنجاح.",
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-inquiries"],
      });
      setDeleteInquiryId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ ما",
        msg: "تعذر حذف الاقتراح. حاول مرة أخرى.",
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
    (mode: "create" | "edit" | "view", inquiry?: InquiryRecord) => {
      setModalMode(mode);
      setSelectedInquiryId(inquiry?.id ?? null);
      setSelectedInquiryCanEdit(Boolean(inquiry?.actions?.is_editable));
      setModalOpen(true);
    },
    []
  );

  const columns = useMemo(
    () => [
      { key: "id", label: "رقم الطلب" },
      { key: "created_at.human", label: "تاريخ الطلب" },
      { key: "title", label: "عنوان الاقتراح" },
      { key: "type.label", label: "نوع الاقتراح" },
      {
        key: "status.value",
        label: "حالة الطلب",
        renderValue: (row: Record<string, any>) => {
          const inquiry = row as InquiryRecord;
          return renderStatusChip(inquiry.status?.value, inquiry.status?.label);
        },
      },
      {
        key: "actions",
        label: "الإجراءات",
        renderValue: (row: Record<string, any>) => {
          const inquiry = row as InquiryRecord;
          return (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              {inquiry.actions?.is_viewable ? (
                <IconButton
                  onClick={() => handleOpenModal("view", inquiry)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/eye.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}
              {inquiry.actions?.is_editable ? (
                <IconButton
                  onClick={() => handleOpenModal("edit", inquiry)}
                  size="small"
                >
                  <SvgColor
                    width={18}
                    src="/assets/images/icons/edit.svg"
                    color="black"
                  />
                </IconButton>
              ) : null}

              {inquiry.actions?.is_deletable ? (
                <IconButton
                  onClick={() =>
                    typeof inquiry.id === "number" &&
                    setDeleteInquiryId(inquiry.id)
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
        title="تقديم اقتراح"
        description="شاركنا اقتراحاتك ومبادراتك لتطوير بيئة العمل"
        button={
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus.svg" />
            }
            onClick={() => handleOpenModal("create")}
          >
            طلب اقتراح جديد
          </Button>
        }
      />
      <CustomTable
        title="طلبات الاقتراحات"
        columns={columns}
        rows={inquiries}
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
              تحميل كشف طلبات الاقتراحات
            </Button>
          </>
        }
      />
      <CreateInquiryModal
        open={modalOpen}
        mode={modalMode}
        inquiryId={selectedInquiryId}
        canEdit={selectedInquiryCanEdit}
        onSwitchToEdit={() => setModalMode("edit")}
        onClose={() => {
          setModalOpen(false);
          setModalMode("create");
          setSelectedInquiryId(null);
          setSelectedInquiryCanEdit(false);
        }}
      />
      <DeleteDialogue
        open={Boolean(deleteInquiryId)}
        close={() => setDeleteInquiryId(null)}
        title="حذف طلب الاقتراح"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الاقتراح؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteInquiry.mutateAsync}
        loading={deleteInquiry.isPending}
      />
    </Box>
  );
}
