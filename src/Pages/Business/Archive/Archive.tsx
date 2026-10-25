import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import { deleteArchiveService, getArchivesService } from "@/services/archives";
import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import { IAttachment } from "@/types/attachment.type";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { TArchiveRequest } from "./archive.types";
import ArchiveCharts from "./ArchiveCharts/ArchiveCharts";
import CreateArchiveModal from "./components/CreateArchiveModal";
import EditArchiveRequestModal from "./components/EditArchiveModal/EditArchiveRequestModal";

const archiveCounts = {
  total: {
    title: "إجمالي الملفات",
    icon: "/assets/images/icons/file.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3",
  },
  unarchived: {
    title: "الملفات الغير المؤرشفة",
    icon: "/assets/images/icons/unArchive.svg",
    iconBgColor: "#FFFAEB",
    iconColor: "#b54708",
  },
  archived: {
    title: "الملفات المؤرشفة",
    icon: "/assets/images/icons/archived.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
  downloads: {
    title: "إجمالي التحميلات",
    icon: "/assets/images/icons/download-file.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
};

export default function Archive() {
  const [filters, setFilters] = useState<Record<string, any>>();

  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TArchiveRequest | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openArchiveRequestModal = (data?: TArchiveRequest) =>
    setOpenRequestModal({ open: true, request: data });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteArchiveRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteArchiveService({
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-archives"] });
      invalidateChartQueries(queryClient, "archives");
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف ملف من الأرشيف.",
      });

      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getArchivesService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-archives", currentPage, q, filters],
  });

  const { enums } = useEnums();

  return (
    <Box>
      <SectionTitle title="قراءة ومتابعة الرسائل النصّية المُستلمة" />
      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {Object.entries(archiveCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.title}>
            <CustomCard
              count={data?.data?.counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>
      <ArchiveCharts />
      <CustomTable
        emptyState={{
          title: "لا توجد ملفات مؤرشفة حتى الآن",
          subtitle: "لم تقم بأرشفة أي ملف بعد. يُمكنك أرشفة ملف جديد من هنا",
        }}
        searchText={search}
        setSearchText={setSearch}
        title="الملفات"
        columns={[
          { key: "file_name", label: "اسم الملف" },
          { key: "size.human", label: "الحجم" },
          { key: "type.label", label: "نوع الأرشفة" },
          {
            key: "archived_at.human",
            label: "تاريخ الأرشفة",
            renderValue: (row) =>
              row?.archived_at?.string &&
              new Date(row?.archived_at?.string).toLocaleDateString("ar-SA"),
          },
          {
            key: "status.value",
            label: "الحالة",
            renderValue: ({ status }) => {
              return (
                <StatusChip
                  status={status?.value}
                  text={status?.label}
                  {...(status?.value === "archived"
                    ? { backgroundColor: "#F9FAFB", color: "#1F2A37" }
                    : { backgroundColor: "#ECFDF3", color: "#085D3A" })}
                />
              );
            },
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row.actions?.is_viewable && (
                  <IconButton
                    onClick={() => openArchiveRequestModal(row)}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" alt="عرض" />
                  </IconButton>
                )}
                {row.actions?.is_deletable && (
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
                )}
                {row.attachment?.url && (
                  <DownloadButton attachment={row?.attachment} />
                )}
              </Stack>
            ),
          },
        ]}
        rows={data?.data?.archives || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={data?.meta?.last_page}
        totalItems={data?.meta?.total}
        perPage={data?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        filters={[
          {
            type: "date-range",
            label: "التاريخ",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },

          {
            name: "file_name",
            label: " اسم الملف",
            type: "text",
          },
          {
            name: "type",
            label: " نوع الأرشفة",
            type: "select",
            options: enums?.archives?.type,
          },
          {
            name: "status",
            label: "الحالة ",
            type: "select",
            options: enums?.archives?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        hasSearch
        buttons={
          <AuthorizationBoundary isElement permissions={"contacts.create"}>
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => openArchiveRequestModal()}
            >
              أرشفة ملف جديد
            </Button>
          </AuthorizationBoundary>
        }
      />

      <CreateArchiveModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />

      <EditArchiveRequestModal
        open={
          openRequestModal?.request?.id && openRequestModal
            ? openRequestModal
            : { open: false }
        }
        onClose={handleCloseModal}
      />

      <DeleteDialogue
        title="حذف الملف"
        subtitle="هل أنت متأكد من حذف هذا الملف؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteArchiveRequest.mutate}
      />
    </Box>
  );
}

const DownloadButton = ({ attachment }: { attachment: IAttachment }) => {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => downloadAttachmentService({ id: attachment?.id }),
        name: attachment?.file_name,
      }),
    onSuccess: () => {
      toast.success({
        title: "تحميل الملف",
        msg: "تم تحميل الملف بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <IconButton
      sx={{ width: 36, height: 36, display: "grid", placeItems: "center" }}
      onClick={() => mutate()}
      loading={isPending}
    >
      <img src="/assets/images/icons/download.svg" alt="تحميل" />
    </IconButton>
  );
};
