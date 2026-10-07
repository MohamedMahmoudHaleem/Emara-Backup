import CustomCard from "@/Components/CustomCard";
import { CustomSwitch } from "@/Components/CustomSwitch";
import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import SectionTitle from "@/Components/SectionTitle";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import AuthorizationBoundary from "@/Router/AuthorizationBoundary";
import {
  deleteTicketService,
  getTicketsService,
  toggleTicketStatusService,
} from "@/services/tickets/managerTickets";
import { formatFilters } from "@/utils/helpers/formatFilters";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, Grid, IconButton, Stack, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import { ar } from "date-fns/locale";
import { useState } from "react";
import TicketFormModal from "../TicketForm/TicketFormModal";
import { ITicket } from "../ticket.type";

const ticketsCounts = [
  {
    key: "total",
    title: "إجمالي الطلبات",
    icon: "/assets/images/icons/files.svg",
    iconBgColor: "#EFF8FF",
    iconColor: "#175cd3 ",
  },
  {
    key: "inactive",
    title: "الطلبات قيد الإعداد",
    icon: "/assets/images/icons/form-draft.svg",
    iconBgColor: "#F9FAFB",
    iconColor: "#161616",
  },
  {
    key: "active",
    title: "الطلبات المنشورة",
    icon: "/assets/images/icons/check-in-circle.svg",
    iconBgColor: "#ECFDF3",
    iconColor: "#067647",
  },
];

export default function TicketsList() {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<Record<string, any>>();

  const [ticketModal, setTicketModal] = useState<{
    open: boolean;
    ticketId?: number;
    isShow?: boolean;
  }>({ open: false });
  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);

  const openDelete = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteTicket = useMutation({
    mutationFn: async () => {
      if (openDeleteModal)
        return await deleteTicketService({
          id: openDeleteModal,
        });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-tickets"] });
      toast.success({
        title: "تم الحذف!",
        msg: "تم حذف الطلب الخاص بك",
      });
      handleCloseDeleteModal();
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const toggleStatus = useMutation({
    mutationFn: async (id: number) => {
      return await toggleTicketStatusService({
        id,
      });
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["get-tickets"] }),
    onError: () => toast.error({ msg: "حدث خطأ غير متوقع" }),
  });

  const { data, isLoading } = useQuery({
    queryFn: async () =>
      getTicketsService({
        page: currentPage,
        filters: formatFilters(filters),
      }),
    queryKey: ["get-tickets", currentPage, filters],
  });

  return (
    <>
      <SectionTitle title="إدارة ومتابعة الطلبات" />

      <Grid container spacing={3} sx={{ my: 3, flexGrow: 1 }}>
        {ticketsCounts.map((item) => (
          <Grid size={{ xs: 12, md: 6, lg: 4 }} key={item.title}>
            <CustomCard
              count={data?.counts?.[item?.key] || 0}
              title={item.title}
              icon={item.icon}
              isLoading={isLoading}
              iconColor={item?.iconColor}
              iconBgColor={item?.iconBgColor}
            />
          </Grid>
        ))}
      </Grid>

      <TicketFormModal
        open={ticketModal.open}
        ticketId={ticketModal.ticketId}
        isShow={ticketModal.isShow}
        onClose={() => setTicketModal({ open: false })}
        onEdit={() => setTicketModal((prev) => ({ ...prev, isShow: false }))}
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteTicket.mutate}
        title="حذف الطلب"
        subtitle="هل أنت متأكد من حذف هذا الطلب؟، هذا الإجراء إذا قمت به لا يمكن التراجع عنه"
      />

      <CustomTable
        title="الطلبات"
        columns={[
          { key: "title", label: "عنوان الطلب" },
          { key: "workflow.title", label: "مسار العمل" },
          {
            key: "is_active",
            label: "حالة الطلب",
            renderValue: (row) => (
              <StatusChip
                status={"custom"}
                text={row?.is_active ? "نشط" : "غير نشط"}
                color={row?.is_active ? "#085D3A" : "#912018"}
                backgroundColor={row?.is_active ? "#ECFDF3" : "#FEF3F2"}
              />
            ),
          },
          {
            key: "created_at",
            label: "تاريخ النشر",
            renderValue: (row) => (
              <Typography>
                {row?.created_at?.string
                  ? format(new Date(row.created_at.string), "dd MMMM yyyy", {
                      locale: ar,
                    })
                  : "-"}
              </Typography>
            ),
          },
          {
            key: "toggle",
            label: "تفعيل الطلب",
            renderValue: (row) =>
              row?.abilities?.update && (
                <CustomSwitch
                  checked={!!row?.is_active}
                  disabled={
                    toggleStatus?.isPending &&
                    toggleStatus.variables === row?.id
                  }
                  onClick={() => toggleStatus?.mutate(row?.id)}
                />
              ),
          },
          {
            key: "actions",
            label: "الإجراءات",
            sx: { width: "1%", whiteSpace: "nowrap", minWidth: "100px" },
            renderValue: (row) => (
              <Stack direction="row" gap={1}>
                {row?.abilities?.view && (
                  <IconButton
                    onClick={() =>
                      setTicketModal({
                        open: true,
                        ticketId: row?.id,
                        isShow: true,
                      })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/eye.svg" />
                  </IconButton>
                )}
                {row?.abilities?.update && (
                  <IconButton
                    onClick={() =>
                      setTicketModal({ open: true, ticketId: row?.id })
                    }
                    sx={{ width: "32px", height: "32px" }}
                  >
                    <img src="/assets/images/icons/edit.svg" />
                  </IconButton>
                )}
                {row?.abilities?.delete && (
                  <IconButton
                    onClick={() =>
                      typeof row?.id === "number" && openDelete(row?.id)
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
        rows={(data?.data as ITicket[]) || []}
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
            label: "تاريخ النشر",
            children: [
              { name: "created_at_from", label: "من" },
              { name: "created_at_to", label: "إلى" },
            ],
          },
          {
            name: "is_active",
            label: "حالة الطلب",
            type: "select",
            options: [
              { label: "نشط", value: "1" },
              { label: "غير نشط", value: "0" },
            ],
          },
        ]}
        setFiltersValue={setFilters}
        filtersValue={filters}
        emptyState={{
          title: "لا توجد طلبات حتى الآن",
          subtitle: "لم تقم بإضافة أي طلب بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        buttons={
          <AuthorizationBoundary
            isElement
            permissions={"manager.tickets.create"}
          >
            <Button
              variant="contained"
              startIcon={
                <SvgColor
                  width={20}
                  src="/assets/images/icons/plus-circle.svg"
                />
              }
              onClick={() => setTicketModal({ open: true })}
            >
              إضافة طلب جديد
            </Button>
          </AuthorizationBoundary>
        }
      />
    </>
  );
}
