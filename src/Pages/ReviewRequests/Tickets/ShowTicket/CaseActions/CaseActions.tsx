import { acceptCaseService } from "@/services/tickets/reviewTickets";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, Stack } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import RefuseCaseModal from "./RefuseCaseModal";

type Props = {
  abilities: {
    approve: boolean;
    reject: boolean;
  };
};

export default function CaseActions({ abilities }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { ticketId, caseId } = useParams();
  const [open, setOpen] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      ticketId &&
      caseId &&
      acceptCaseService({
        ticketId,
        id: caseId,
      }),

    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["show-review-ticket", ticketId],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-review-case", ticketId, caseId],
        });
        toast.success({
          title: "تمت الموافقة بنجاح!",
          msg: "تم القبول المبدئي للطلب وانتقاله إلى المرحلة التالية، وسيتم إشعار الموظف بالتحديث.",
        });
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <>
      <Stack direction="row" gap={2}>
        {abilities?.approve && (
          <Button
            variant="contained"
            onClick={() => mutate()}
            loading={isPending}
            disabled={open}
          >
            قبول
          </Button>
        )}
        {abilities?.reject && (
          <Button
            disabled={isPending}
            sx={{ color: "text.primary" }}
            onClick={() => setOpen(true)}
          >
            رفض
          </Button>
        )}
      </Stack>

      <RefuseCaseModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
