import DeleteDialogue from "@/Components/DeleteDialogue";
import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteWebExRequestService,
  exportWebExRequestService,
  getWebExRequestService,
} from "@/services/webEx";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import useToaster from "@/utils/hooks/useSnackbar";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CreateWebAppRequestModal from "./WebExAppRequestModal/CreateWebAppRequestModal";
import EditWebExModal from "./WebExAppRequestModal/EditWebExAppModal/EditWebExModal";
import { TWebExAppMeetingRequest } from "./WebExAppTypes";

const WebExAppDataCounts = {
  total: {
    title: "إجمالي الطلبات ",
    icon: "/assets/images/icons/files.svg",
  },
  under_review: {
    title: "الطلبات قيد المراجعة",
    icon: "/assets/images/icons/reload.svg",
  },
  completed: {
    title: "الطلبات المكتملة",
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function WebExApp() {
  const toast = useToaster();
  const { enums } = useEnums();
  const queryClient = useQueryClient();

  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);
  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: TWebExAppMeetingRequest | null;
    isEditing?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openWebExRequestModal = (
    data?: TWebExAppMeetingRequest,
    isEditing?: boolean,
  ) => setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteWebExAppMeetingRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteWebExRequestService({ id: openDeleteModal });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-webEx-request"] });
      toast.success({ msg: "تم حذف الطلب بنجاح" });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ في حذف الطلب" });
    },
  });
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading } = useQuery({
    queryFn: () =>
      getWebExRequestService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-webEx-request", currentPage, q, filters],
  });
  const { counts, webex_meetings, meta } = data ?? {};

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "خدمات أخرى" },
            { name: "تطبيق WebEx" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="تطبيق WebEx"
          description="انضم إلى الاجتماعات المرئية أو أنشئ اجتماعاً جديداً"
          button={
            <AuthorizationBoundary
              isElement
              permissions={"webex_meetings.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => openWebExRequestModal()}
              >
                طلب رابط الاجتماع
              </Button>
            </AuthorizationBoundary>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(WebExAppDataCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={counts?.[key]}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        title="كشف طلبات الاجتماعات"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.date", label: "تاريخ الطلب" },
          { key: "title", label: "عنوان الاجتماع" },
          { key: "meeting_at.date", label: "تاريخ الاجتماع" },
          { key: "meeting_at.time", label: "وقت الاجتماع" },
          {
            key: "status.value",
            label: "حالة الطلب",
            renderValue: (row) => {
              return <StatusChip status={row?.status?.value} />;
            },
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row: any) => (
              <Stack direction="row" gap={1}>
                {row?.actions?.is_viewable && (
                  <IconButton
                    onClick={() => {
                      openWebExRequestModal(row);
                    }}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_editable && (
                  <IconButton
                    onClick={() => {
                      openWebExRequestModal(row, true);
                    }}
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}
                {row?.actions?.is_deletable && (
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
              </Stack>
            ),
          },
        ]}
        rows={webex_meetings || []}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        filters={[
          {
            type: "date-range",
            label: "تاريخ الطلب",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
          { label: "عنوان الاجتماع", name: "title", type: "text" },
          {
            type: "time-range",
            label: "وقت الاجتماع",
            children: [
              { name: "meeting_at_from", label: "من" },
              { name: "meeting_at_to", label: "إلى" },
            ],
          },
          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.webex_meetings?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        hasSearch
        searchText={search}
        setSearchText={setSearch}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"webex_meetings.export"}
          >
            <ExportButton
              service={() =>
                exportWebExRequestService({
                  ...formatFilters(filters),
                  q,
                })
              }
            />
          </AuthorizationBoundary>
        }
      />
      <CreateWebAppRequestModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <EditWebExModal
        open={
          openRequestModal?.request?.id && openRequestModal
            ? openRequestModal
            : { open: false }
        }
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />
      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        title="حذف طلب اجتماع WebEx"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteWebExAppMeetingRequest.mutate}
      />
    </Box>
  );
}
