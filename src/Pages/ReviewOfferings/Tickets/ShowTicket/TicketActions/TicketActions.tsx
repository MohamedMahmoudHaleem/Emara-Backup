import { acceptTicketService } from "@/services/offerings/reviewerOfferings";
import useToaster from "@/utils/hooks/useSnackbar";
import { Button, Stack } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useParams } from "react-router-dom";
import RefuseTicketModal from "./RefuseTicketModal";

type Props = {
  abilities: {
    approve: boolean;
    reject: boolean;
  };
};

export default function TicketActions({ abilities }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { offeringId, ticketId } = useParams();
  const [open, setOpen] = useState(false);

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      offeringId &&
      ticketId &&
      acceptTicketService({
        offeringId,
        id: ticketId,
      }),

    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["show-review-offering", offeringId],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-review-ticket", offeringId, ticketId],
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

      <RefuseTicketModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
