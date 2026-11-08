import CustomCard from "@/Components/CustomCard";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportMenuButton from "@/Components/ExportMenuButton";
import SettingsButton from "@/Components/SettingsButton";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { downloadFile } from "@/services/downloadFile";
import {
  deleteReportService,
  downloadReportService,
  exportReportsService,
  getReportsService,
} from "@/services/reportManagement/reports";
import { formatFilters } from "@/utils/helpers/formatFilters";
import {
  getBlobErrorMessage,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { IReport, IReportsCounts, TReportFrequency } from "./report.type";
import ReportFormModal from "./ReportForm/ReportFormModal";
import ShareReportModal from "./ShareForm/ShareReportModal";

const reportsCounts: {
  key: keyof IReportsCounts;
  title: string;
  icon: string;
  iconBgColor: string;
  iconColor: string;
}[] = [
  {
    key: "total",
    title: "إجمالي التقارير",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3",
  },
  {
    key: "scheduled",
    title: "التقارير المجدولة",
    icon: "/assets/images/icons/timing.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  {
    key: "custom_templates",
    title: "القوالب المخصصة",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "shared_with_me",
    title: "التقارير المشاركة معي",
    icon: "/assets/images/icons/sent.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

const frequencyColors: Record<
  TReportFrequency | "none",
  { color: string; backgroundColor: string }
> = {
  daily: { color: "#B54708", backgroundColor: "#FFFAEB" },
  weekly: { color: "#175CD3", backgroundColor: "#EFF8FF" },
  monthly: { color: "#067647", backgroundColor: "#ECFDF3" },
  yearly: { color: "#5925DC", backgroundColor: "#F4F3FF" },
  none: { color: "#4D5761", backgroundColor: "#F3F4F6" },
};

const ScheduleChip = ({ report }: { report: IReport }) => {
  const frequency = report.is_scheduled
    ? report.schedule?.frequency
    : undefined;
  const colors = frequencyColors[frequency?.value ?? "none"] ?? frequencyColors.none;

  return (
    <StatusChip
      status="custom"
      text={frequency?.label ?? "غير مُجدول"}
      {...colors}
    />
  );
};

export default function Reports() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState("");
  const q = useDebounce(search);

  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [shareReport, setShareReport] = useState<IReport | null>(null);
  // create, view or edit
  const [formModal, setFormModal] = useState<{
    open: boolean;
    reportId?: number;
    isView?: boolean;
  }>({ open: false });

  const deleteReport = useMutation({
    mutationFn: async () => {
      if (deleteId) return await deleteReportService({ id: deleteId });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-reports"] });
      toast.success({ title: "تم الحذف!", msg: "تم حذف التقرير بنجاح" });
      setDeleteId(null);
    },
    onError: (err) => {
      toast.error({ msg: getErrorMessage(err) });
    },
  });

  const downloadReport = useMutation({
    mutationFn: async (report: IReport) => {
      const blob = await downloadReportService({
        id: report.id,
        format: report.export_format?.value,
      });
      // the extension of what the server returned, else the report export format
      const extension = blob.type.includes("pdf")
        ? "pdf"
        : blob.type.includes("csv")
          ? "csv"
          : blob.type.includes("sheet")
            ? "xlsx"
            : (report.export_format?.value ?? "xlsx");

      await downloadFile({
        service: async () => blob,
        name: `${report.title}.${extension}`,
      });
    },
    onSuccess: () => {
      toast.success({ title: "التحميل", msg: "تم تحميل التقرير بنجاح" });
    },
    onError: async (err) => {
      toast.error({ msg: await getBlobErrorMessage(err) });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: () =>
      getReportsService({
        page: currentPage,
        search: q?.trim() || undefined,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-reports", currentPage, q, filters],
  });

  const counts: IReportsCounts | undefined = data?.counts;

  return (
    <Box>
      <SectionTitle title="إدارة ومتابعة التقارير" />

      <Grid container spacing={3} sx={{ mb: 1, flexGrow: 1 }}>
        {reportsCounts.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.key}>
            <CustomCard
              count={counts?.[item.key] ?? 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item.iconColor}
              iconBgColor={item.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <ReportFormModal
        open={formModal.open}
        reportId={formModal.reportId}
        isView={formModal.isView}
        onEdit={() => setFormModal((prev) => ({ ...prev, isView: false }))}
        onClose={() => setFormModal({ open: false })}
      />

      <ShareReportModal
        open={!!shareReport}
        report={shareReport}
        onClose={() => setShareReport(null)}
      />

      <DeleteDialogue
        open={!!deleteId}
        close={() => setDeleteId(null)}
        onDelete={deleteReport.mutate}
        title="حذف التقرير"
        subtitle="هل أنت متأكد من حذف هذا التقرير؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="التقارير"
        emptyState={{
          title: "لا توجد تقارير حتى الآن",
          subtitle:
            "لم تقم بإضافة أي تقرير بعد. يُمكنك إضافة تقرير جديد من هنا",
        }}
        columns={[
          { key: "title", label: "اسم التقرير" },
          {
            key: "creator",
            label: "تم بواسطة",
            renderValue: (row) => (
              <Stack direction="row" alignItems="center" gap={1}>
                <Avatar sx={{ width: 28, height: 28, fontSize: 14 }}>
                  {row?.creator?.charAt(0)?.toUpperCase()}
                </Avatar>
                <Typography>{row?.creator}</Typography>
              </Stack>
            ),
          },
          {
            key: "schedule",
            label: "حالة التقرير",
            renderValue: (row) => <ScheduleChip report={row as IReport} />,
          },
          {
            key: "export_format",
            label: "صيغة التصدير",
            renderValue: (row) => (
              <Typography
                component="span"
                sx={{
                  fontSize: "12px",
                  fontWeight: 500,
                  border: "1px solid #E5E7EB",
                  backgroundColor: "#F9FAFB",
                  borderRadius: "4px",
                  px: 0.75,
                  py: 0.25,
                }}
              >
                .{row?.export_format?.label}
              </Typography>
            ),
          },
          {
            key: "abilities",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "120px" },
            renderValue: (row) => {
              const report = row as IReport;

              const menuItems = [
                ...(report.abilities?.download
                  ? [
                      {
                        label: "تحميل التقرير",
                        icon: "/assets/images/icons/download.svg",
                        loading: downloadReport.isPending,
                        onClick: () => downloadReport.mutate(report),
                      },
                    ]
                  : []),
                ...(report.abilities?.share
                  ? [
                      {
                        label: "مشاركة التقرير",
                        icon: "/assets/images/icons/sent.svg",
                        onClick: () => setShareReport(report),
                      },
                    ]
                  : []),
                ...(report.abilities?.delete
                  ? [
                      {
                        label: "حذف التقرير",
                        icon: "/assets/images/icons/delete.svg",
                        color: "#B42318",
                        onClick: () => setDeleteId(report.id),
                      },
                    ]
                  : []),
              ];

              return (
                <Stack direction="row" gap={1} alignItems="center">
                  {report.abilities?.view && (
                    <IconButton
                      onClick={() =>
                        setFormModal({
                          open: true,
                          reportId: report.id,
                          isView: true,
                        })
                      }
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/eye.svg" alt="" />
                    </IconButton>
                  )}
                  {report.abilities?.update && (
                    <IconButton
                      onClick={() =>
                        setFormModal({ open: true, reportId: report.id })
                      }
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/edit.svg" alt="" />
                    </IconButton>
                  )}
                  {menuItems.length > 0 && (
                    <SettingsButton menuItems={menuItems} />
                  )}
                </Stack>
              );
            },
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
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        // TODO: confirm the filter params
        filters={[
          {
            name: "is_scheduled",
            label: "حالة التقرير",
            type: "select",
            options: [
              { label: "مُجدول", value: "1" },
              { label: "غير مُجدول", value: "0" },
            ],
          },
          {
            name: "export_format",
            label: "صيغة التصدير",
            type: "select",
            options: [
              { label: "PDF", value: "pdf" },
              { label: "XLSX", value: "xlsx" },
              { label: "CSV", value: "csv" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <Box sx={{ display: "flex", gap: 2 }}>
            {data?.data?.length > 0 && (
              <AuthorizationBoundary
                isElement
                permissions="manager.reports.export"
              >
                <ExportMenuButton
                  fileName="التقارير"
                  service={(format) =>
                    exportReportsService({
                      format,
                      filters: {
                        q: q?.trim() || undefined,
                        ...formatFilters(filters),
                      },
                    })
                  }
                />
              </AuthorizationBoundary>
            )}
            <AuthorizationBoundary
              isElement
              permissions="manager.reports.create"
            >
              <Button
                variant="contained"
                onClick={() => setFormModal({ open: true })}
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
              >
                إضافة تقرير جديد
              </Button>
            </AuthorizationBoundary>
          </Box>
        }
      />
    </Box>
  );
}
