import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import {
  deleteTicketService,
  getTicketsService,
  showEmployeeOfferingService,
} from "@/services/offerings/employeeOfferings";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import TicketViewModal from "./TicketDetails/TicketViewModal";
import CreateTicketModal from "./CreateTicketModal";
import { TEmployeeOffering } from "./employee-offering.type";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

export default function EmployeeOffering() {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const { offeringId } = useParams();

  const { data: offering } = useQuery<TEmployeeOffering>({
    queryFn: async () => offeringId && showEmployeeOfferingService({ offeringId }),
    queryKey: ["show-employee-offering", offeringId],
    enabled: !!offeringId,
  });

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const handleOpenCreateModal = () => setOpenCreateModal(true);
  const handleCloseCreateModal = () => setOpenCreateModal(false);

  const [viewTicketId, setViewTicketId] = useState<number | null>(null);
  const handleViewTicket = (id: number) => setViewTicketId(id);
  const handleCloseViewTicket = () => setViewTicketId(null);

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);
  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteTicketRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal && offeringId)
        return await deleteTicketService({
          offeringId,
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-employee-tickets"] });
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

  const [currentPage, setCurrentPage] = useState(1);

  const { data: tickets, isLoading } = useQuery({
    queryFn: async () =>
      offeringId &&
      getTicketsService({
        page: currentPage,
        offeringId,
      }),
    queryKey: ["get-employee-tickets", currentPage, offeringId],
    enabled: !!offeringId,
  });

  return (
    <Box>
      <CustomTable
        emptyState={{
          title: "لا توجد طلبات حتى الآن",
          subtitle: "لم تقم بإضافة أي طلب بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title={offering?.title}
        columns={[
          { key: "id", label: "رقم الطلب" },
          {
            key: "created_at.human",
            label: "تاريخ الطلب",
            renderValue: (row) => formatLocalDate(row?.created_at),
          },
          {
            key: "status.value",
            label: "حالة الطلب",
            renderValue: (row) => {
              return (
                <StatusChip
                  status={row?.status?.value}
                  text={row?.status?.label}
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
                {/* {row?.actions?.is_viewable && ( */}
                <IconButton
                  onClick={() => row?.id && handleViewTicket(row?.id)}
                  sx={{ width: "32px", height: "32px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/eye.svg"
                    color="black"
                    width={20}
                  />
                </IconButton>
                {/* )} */}
                {/* {row?.actions?.delete && ( */}
                <IconButton
                  onClick={() =>
                    typeof row?.id === "number" && handleDeleteRequest(row?.id)
                  }
                  sx={{ width: "32px", height: "32px" }}
                >
                  <SvgColor
                    src="/assets/images/icons/delete.svg"
                    color="black"
                    width={20}
                  />
                </IconButton>
                {/* )} */}
              </Stack>
            ),
          },
        ]}
        rows={tickets?.data || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={tickets?.meta?.last_page}
        totalItems={tickets?.meta?.total}
        perPage={tickets?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        buttons={
          // <AuthorizationBoundary
          //   isElement
          //   permissions={"ticket_requests.create"}
          // >
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
            }
            onClick={handleOpenCreateModal}
            disabled={!offeringId || !offering?.form?.inputs?.length}
          >
            إضافة طلب جديد
          </Button>
          // {/* </AuthorizationBoundary> */}
        }
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteTicketRequest.mutate}
      />

      {!!offeringId && (
        <TicketViewModal
          open={!!viewTicketId}
          onClose={handleCloseViewTicket}
          offeringId={offeringId}
          ticketId={viewTicketId}
          inputs={offering?.form?.inputs ?? []}
        />
      )}

      {!!offeringId && (
        <CreateTicketModal
          key={offeringId}
          open={openCreateModal}
          onClose={handleCloseCreateModal}
          offeringId={offeringId}
          inputs={offering?.form?.inputs ?? []}
        />
      )}
    </Box>
  );
}
