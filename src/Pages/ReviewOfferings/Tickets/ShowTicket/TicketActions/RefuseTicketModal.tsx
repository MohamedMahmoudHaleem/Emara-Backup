import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { rejectTicketService } from "@/services/offerings/reviewerOfferings";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import * as yup from "yup";

const schema = yup.object({
  comment: yup.string().trim().required("سبب الرفض مطلوب"),
});

type Props = {
  open: boolean;
  onClose: () => void;
};
export default function RefuseTicketModal({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const { offeringId, ticketId } = useParams();

  const methods = useForm({
    resolver: yupResolver(schema),
  });

  const { handleSubmit, reset, setError } = methods;

  const { mutate, isPending } = useMutation({
    mutationFn: async ({ comment }: { comment: string }) =>
      offeringId &&
      ticketId &&
      rejectTicketService({
        offeringId,
        id: ticketId,
        comment,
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
          title: "تم الإرسال بنجاح!",
          msg: "تم رفض الطلب، وسيتلقى الموظف إشعاراً بالتحديث",
        });
        reset();
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="رفض الطلب"
      icon={<SvgColor src="/assets/images/icons/cancel-circle.svg" color="#161616" />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm
            inputs={[
              {
                type: "text",
                name: "comment",
                label: "سبب الرفض",
                placeholder: "أدخل السبب",
                required: true,
                rows: 4,
              },
            ]}
          />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              إرسال
            </Button>
            <Button
              disabled={isPending}
              onClick={onClose}
              variant="outlined"
              fullWidth
            >
              إغلاق
            </Button>
          </Box>
        </form>
      </FormProvider>
    </CustomModal>
  );
}
