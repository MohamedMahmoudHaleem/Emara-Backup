import ExportButton from "@/Components/ExportButton";
import StatusChip from "@/Components/StatusChip";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteHallReservationService,
  exportHallReservationsService,
  getHallReservationService,
} from "@/services/hallReservation";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useDebounce from "@/utils/hooks/useDebounce";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import CreateHallReservationModal from "./HallReservationForms/CreateHallReservationModal";
import ShowHallReservationModal from "./HallReservationForms/ShowHallReservation/ShowHallReservationModal";
import { IHallReservation } from "./types/hallReservation.type";

const requestCounts = {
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
    icon: "/assets/images/icons/correct-circle.svg",
  },
};

export default function HallReservation() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { enums } = useEnums();

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setOpenDeleteModal] = useState<number | null>(null);

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: IHallReservation | null;
    isEditing?: boolean;
  }>({ open: false });

  const [filters, setFilters] = useState<Record<string, any>>();
  const [search, setSearch] = useState<string>();
  const q = useDebounce(search);

  const openHallReservationModal = (
    data?: IHallReservation,
    isEditing?: boolean,
  ) => setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

  const openEditMode = () =>
    setOpenRequestModal((prev) => ({ ...prev, isEditing: true }));

  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);

  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteHallReservation = useMutation({
    mutationFn: async () => {
      if (deleteModalOpen)
        return await deleteHallReservationService({ id: deleteModalOpen });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-hall-reservation"] });
      toast.success({
        title: "تم الحذف بنجاح",
        msg: "تم حذف طلب حجز القاعة.",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getHallReservationService({
        page: currentPage,
        q,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-hall-reservation", currentPage, q, filters],
  });

  const { counts, requests, meta } = data || {};

  return (
    <>
      <CreateHallReservationModal
        open={openRequestModal?.open && !openRequestModal?.request}
        onClose={handleCloseModal}
      />
      <ShowHallReservationModal
        open={
          openRequestModal?.request?.id && openRequestModal
            ? openRequestModal
            : { open: false }
        }
        onClose={handleCloseModal}
        openEditMode={openEditMode}
      />

      <DeleteDialogue
        open={!!deleteModalOpen}
        close={handleCloseDeleteModal}
        title="حذف طلب حجز القاعة"
        subtitle="هل أنت متأكد من أنك تريد حذف هذا الطلب؟ لا يمكن التراجع عن هذا الإجراء."
        onDelete={deleteHallReservation.mutate}
      />

      <Box sx={{ mb: 4 }}>
        <BreadCrumbs
          crumbs={[
            { name: "الرئيسية", path: "/" },
            { name: "الخدمات" },
            { name: "حدمات أخري" },
            { name: "طلب حجز قاعة" },
          ]}
        />
      </Box>
      <Box>
        <SectionTitle
          title="حجز قاعة"
          description="تقديم ومتابعة طلبات حجز قاعة"
          button={
            <AuthorizationBoundary
              isElement
              permissions={"hall_reservation_requests.create"}
            >
              <Button
                variant="contained"
                startIcon={
                  <SvgColor
                    width={20}
                    src="/assets/images/icons/plus-circle.svg"
                  />
                }
                onClick={() => openHallReservationModal()}
              >
                طلب حجز قاعة
              </Button>
            </AuthorizationBoundary>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {Object.entries(requestCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
            <CustomCard
              count={counts?.[key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
            />
          </Grid>
        ))}
      </Grid>
      <CustomTable
        isLoading={isLoading}
        title="كشف حجز القاعات"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.date", label: "تاريخ الطلب" },
          { key: "hall.name", label: "اسم القاعة" },
          { key: "reserved_at.date", label: "تاريخ حجز القاعة" },
          { key: "reserved_at.time", label: "وقت حجز القاعة" },
          { key: "people_count", label: "عدد أشخاص" },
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
            renderValue: (row: any) => {
              return (
                <Stack direction="row" gap={1}>
                  {row?.actions?.is_viewable && (
                    <IconButton
                      onClick={() => {
                        openHallReservationModal(row);
                      }}
                      sx={{ width: "32px", height: "32px" }}
                    >
                      <img src="/assets/images/icons/eye.svg" />
                    </IconButton>
                  )}
                  {row?.actions?.is_editable && (
                    <IconButton
                      onClick={() => {
                        openHallReservationModal(row, true);
                      }}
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
        rows={requests || []}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        hasSearch
        searchText={search}
        setSearchText={setSearch}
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
            type: "date-time-range",
            label: "تاريخ و وقت الضيافة",
            children: [
              { name: "reserved_at_from", label: "من" },
              { name: "reserved_at_to", label: "إلى" },
            ],
          },
          {
            name: "people_count",
            label: "عدد الأشخاص",
            type: "number",
          },
          {
            name: "status",
            label: "حالة الطلب",
            type: "select",
            options: enums?.hall_Reservation_requests?.status,
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"hall_reservation_requests.export"}
          >
            <ExportButton
              service={() =>
                exportHallReservationsService({
                  ...formatFilters(filters),
                  q,
                })
              }
            />
          </AuthorizationBoundary>
        }
      />
    </>
  );
}
