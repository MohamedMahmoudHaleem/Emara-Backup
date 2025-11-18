import StatusChip from "@/Components/StatusChip";
import {
  deleteHallReservationService,
  getHallReservationService,
} from "@/services/hallReservation";
import BreadCrumbs from "@Components/BreadCrumbs";
import CustomCard from "@Components/CustomCard";
import CustomTable from "@Components/CustomTable/CustomTable";
import DeleteDialogue from "@Components/DeleteDialogue";
import ExportAsButton from "@Components/ExportAsButton";
import SectionTitle from "@Components/SectionTitle";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Button, Grid, IconButton } from "@mui/material";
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

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteModalOpen, setOpenDeleteModal] = useState<number | null>(null);

  const [openRequestModal, setOpenRequestModal] = useState<{
    open: boolean;
    request?: IHallReservation | null;
    isEditing?: boolean;
  }>({ open: false });

  const openHallReservationModal = (
    data?: IHallReservation,
    isEditing?: boolean
  ) => setOpenRequestModal({ open: true, request: data, isEditing });

  const handleCloseModal = () => setOpenRequestModal({ open: false });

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
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getHallReservationService({
        page: currentPage,
      }),
    queryKey: ["get-hall-reservation", currentPage],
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
            <Button
              variant="contained"
              startIcon={
                <SvgColor width={20} src="/assets/images/icons/plus.svg" />
              }
              onClick={() => openHallReservationModal()}
            >
              طلب حجز قاعة
            </Button>
          }
        />
      </Box>
      <Grid container spacing={3} sx={{ m: 4, flexGrow: 1 }}>
        {Object.entries(requestCounts).map(([key, item]) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={key}>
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
        isLoading={isLoading}
        title="كشف حجز القاعات"
        columns={[
          { key: "id", label: "رقم الطلب" },
          { key: "created_at.date", label: "تاريخ الطلب" },
          { key: "hall_name", label: "اسم القاعة" },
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
            renderValue: (row: any) => {
              return (
                <>
                  {row?.actions?.is_viewable && (
                    <IconButton
                      onClick={() => {
                        openHallReservationModal(row);
                      }}
                    >
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/eye.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                  {row?.actions?.is_editable && (
                    <IconButton
                      onClick={() => {
                        openHallReservationModal(row, true);
                      }}
                    >
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/edit.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                  {row?.actions?.is_deletable && (
                    <IconButton onClick={() => handleDeleteRequest(row?.id)}>
                      <SvgColor
                        width={18}
                        src="/assets/images/icons/delete.svg"
                        color="black"
                      />
                    </IconButton>
                  )}
                </>
              );
            },
          },
        ]}
        rows={requests || []}
        hasPagination
        totalPagesCount={meta?.last_page}
        page={currentPage}
        handlePageChange={setCurrentPage}
        filters={[]}
        hasSearch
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
              تحميل كشف حجز القاعات
            </Button>
          </>
        }
      />
    </>
  );
}
