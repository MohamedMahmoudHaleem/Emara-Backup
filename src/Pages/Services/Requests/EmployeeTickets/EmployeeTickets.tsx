import CustomTable from "@/Components/CustomTable/CustomTable";
import DeleteDialogue from "@/Components/DeleteDialogue";
import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import {
  deleteCaseService,
  getCasesService,
  showEmployeeTicketService,
} from "@/services/tickets/employeeTickets";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, IconButton, Stack } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import CaseViewModal from "./CaseDetails/CaseViewModal";
import CreateEmployeeTicketModal from "./CreateEmployeeTicketModal";
import { TEmployeeTicket } from "./employee-ticket.type";

export default function EmployeeTickets() {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const { ticketId } = useParams();

  const { data: ticket } = useQuery<TEmployeeTicket>({
    queryFn: async () => ticketId && showEmployeeTicketService({ ticketId }),
    queryKey: ["show-employee-ticket", ticketId],
    enabled: !!ticketId,
  });

  const [openCreateModal, setOpenCreateModal] = useState(false);
  const handleOpenCreateModal = () => setOpenCreateModal(true);
  const handleCloseCreateModal = () => setOpenCreateModal(false);

  const [viewCaseId, setViewCaseId] = useState<number | null>(null);
  const handleViewCase = (id: number) => setViewCaseId(id);
  const handleCloseViewCase = () => setViewCaseId(null);

  const [openDeleteModal, setOpenDeleteModal] = useState<number | null>(null);
  const handleDeleteRequest = (id: number) => setOpenDeleteModal(id);
  const handleCloseDeleteModal = () => setOpenDeleteModal(null);

  const deleteCaseRequest = useMutation({
    mutationFn: async () => {
      if (openDeleteModal && ticketId)
        return await deleteCaseService({
          ticketId,
          id: openDeleteModal,
        });
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-employee-cases"] });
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

  const { data: cases, isLoading } = useQuery({
    queryFn: async () =>
      ticketId &&
      getCasesService({
        page: currentPage,
        ticketId,
      }),
    queryKey: ["get-employee-cases", currentPage, ticketId],
    enabled: !!ticketId,
  });

  return (
    <Box>
      <CustomTable
        emptyState={{
          title: "لا توجد طلبات حتى الآن",
          subtitle: "لم تقم بإضافة أي طلب بعد. يُمكنك إضافة طلب جديد من هنا",
        }}
        title={ticket?.title}
        columns={[
          { key: "id", label: "رقم الطلب" },
          {
            key: "created_at.human",
            label: "تاريخ الطلب",
            renderValue: (row) =>
              row?.created_at?.string &&
              new Date(row?.created_at?.string).toLocaleDateString("ar-SA"),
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
                  onClick={() => row?.id && handleViewCase(row?.id)}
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
        rows={cases?.data || []}
        isLoading={isLoading}
        hasPagination
        totalPagesCount={cases?.meta?.last_page}
        totalItems={cases?.meta?.total}
        perPage={cases?.meta?.per_page}
        handlePageChange={setCurrentPage}
        page={currentPage}
        buttons={
          // <AuthorizationBoundary
          //   isElement
          //   permissions={"case_requests.create"}
          // >
          <Button
            variant="contained"
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/plus-circle.svg" />
            }
            onClick={handleOpenCreateModal}
            disabled={!ticketId || !ticket?.form?.inputs?.length}
          >
            إضافة طلب جديد
          </Button>
          // {/* </AuthorizationBoundary> */}
        }
      />

      <DeleteDialogue
        open={!!openDeleteModal}
        close={handleCloseDeleteModal}
        onDelete={deleteCaseRequest.mutate}
      />

      {!!ticketId && (
        <CaseViewModal
          open={!!viewCaseId}
          onClose={handleCloseViewCase}
          ticketId={ticketId}
          caseId={viewCaseId}
          inputs={ticket?.form?.inputs ?? []}
        />
      )}

      {!!ticketId && (
        <CreateEmployeeTicketModal
          key={ticketId}
          open={openCreateModal}
          onClose={handleCloseCreateModal}
          ticketId={ticketId}
          inputs={ticket?.form?.inputs ?? []}
        />
      )}
    </Box>
  );
}
