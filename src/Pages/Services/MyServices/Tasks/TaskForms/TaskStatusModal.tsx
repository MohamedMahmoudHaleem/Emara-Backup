import CustomSelect from "@/Components/CustomSelect";
import { SvgColor } from "@/Components/SvgColor";
import { changeTaskStatusService } from "@/services/tasks";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Controller, useForm } from "react-hook-form";
import * as yup from "yup";

type Props = {
  open?: { id: number; status: string; task_id?: number };
  onClose: () => void;
};

const schema = yup.object({
  status: yup.string().required("الحالة مطلوبة"),
});

export default function TaskStatusModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { status: open?.status || "" },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: { status: string }) => {
      if (open?.id)
        return changeTaskStatusService({
          id: open?.id,
          status: submitData?.status,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
        queryClient.invalidateQueries({
          queryKey: ["show-task", open?.task_id || open?.id],
        });
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل المهمة الخاصة بك",
        });
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const onSubmit = handleSubmit((data) => mutate(data));

  return (
    <CustomModal
      open={!!open}
      onClose={onClose}
      title="تغيير الحالة للمهمة"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <SvgColor
          src="/assets/images/icons/task/change.svg"
          width={20}
          color="#067647"
        />
      }
    >
      <form onSubmit={onSubmit}>
        <Controller
          name="status"
          control={control}
          render={({ field }) => (
            <CustomSelect
              {...field}
              required
              label="حالة المهمة"
              options={[
                { label: "لم تنفذ بعد", value: "todo" },
                { label: "قيد التنفيذ", value: "in_progress" },
                { label: "تحت المراجعة", value: "under_review" },
                { label: "مكتملة", value: "done" },
              ]}
              value={field.value ?? "todo"}
              helperText={errors?.status?.message}
              error={!!errors?.status?.message}
            />
          )}
        />

        <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
          <Button
            loading={isPending}
            type="submit"
            variant="contained"
            fullWidth
          >
            تأكيد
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
    </CustomModal>
  );
}
