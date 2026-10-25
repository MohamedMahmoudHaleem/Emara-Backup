import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";

import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import StatusChip, { type StatusType } from "@Components/StatusChip";
import { SvgColor } from "@Components/SvgColor";
import useToaster from "@utils/hooks/useSnackbar";

import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteInquiryService,
  getInquiriesService,
} from "@/services/employeeVoice/inquiries";
import { formatFilters } from "@/utils/helpers/formatFilters";
import CreateInquiryModal from "./CreateInquiryModal";
import InquiriesCharts from "./InquiriesCharts/InquiriesCharts";
import {
  type InquiriesIndexResponse,
  type InquiryRecord,
} from "./inquiries.types";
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
    title: "إجمالي الاستفسارات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  under_review: {
    title: "الاستفسارات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  completed: {
    title: "الاستفسارات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  rejected: {
    title: "الاستفسارات المرفوضة",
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

export default function Inquiries() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [filters, setFilters] = useState<Record<string, any>>();
  const [currentPage, setCurrentPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit" | "view">(
    "create",
  );
  const [selectedInquiryId, setSelectedInquiryId] = useState<number | null>(
    null,
  );
  const [selectedInquiryCanEdit, setSelectedInquiryCanEdit] = useState(false);
  const [deleteInquiryId, setDeleteInquiryId] = useState<number | null>(null);

  const { data, isLoading, isFetching, isError } =
    useQuery<InquiriesIndexResponse>({
      queryKey: ["employee-voice-inquiries", currentPage, filters],
      queryFn: () =>
        getInquiriesService({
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
      msg: "تعذر تحميل الاقتراحات. حاول مرة أخرى.",
    });
  }, [isError, toast]);

  const inquiries = data?.data?.inquiries ?? [];
  const meta = data?.meta;

  const totalPages = meta?.last_page ?? 1;
  const totalItems = meta?.total ?? inquiries.length;
  const perPage = meta?.per_page ?? (inquiries.length || 10);

  const deleteInquiry = useMutation({
    mutationFn: async () => {
      if (!deleteInquiryId) {
        return;
      }

      return await deleteInquiryService({
        id: deleteInquiryId,
      });
    },
    onSuccess: () => {
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-inquiries"],
      });
      queryClient.invalidateQueries({
        queryKey: ["employee-voice-counts"],
      });
      invalidateChartQueries(queryClient, "employee-voice-inquiries");
      setDeleteInquiryId(null);
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ غير متوقع",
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
        sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
        renderValue: (row: Record<string, any>) => {
          const inquiry = row as InquiryRecord;
          return (
            <Stack direction="row" gap={1}>
              {inquiry.actions?.is_viewable && (
                <IconButton
                  onClick={() => handleOpenModal("view", inquiry)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/eye.svg" />
                </IconButton>
              )}
              {inquiry.actions?.is_editable && (
                <IconButton
                  onClick={() => handleOpenModal("edit", inquiry)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <img src="/assets/images/icons/edit.svg" />
                </IconButton>
              )}

              {inquiry.actions?.is_deletable && (
                <IconButton
                  onClick={() =>
                    typeof inquiry.id === "number" &&
                    setDeleteInquiryId(inquiry.id)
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
      <SectionTitle title="تقديم ومتابعة طلبات الاستفسارات" />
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
      <InquiriesCharts />
      <CustomTable
        emptyState={{
          title: "لا توجد استفسارات حتى الآن",
          subtitle: "لم تقم بإضافة أي استفسار بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title="الطلبات"
        columns={columns}
        rows={inquiries}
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
            label: "نوع الاستفسار",
            name: "type",
            options: enums?.employee_voice?.inquiries?.type,
          },
          {
            type: "select",
            label: "حالة الطلب",
            name: "status",
            options: enums?.employee_voice?.status,
          },
        ]}
        buttons={
          <AuthorizationBoundary isElement permissions={"inquiries.create"}>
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
