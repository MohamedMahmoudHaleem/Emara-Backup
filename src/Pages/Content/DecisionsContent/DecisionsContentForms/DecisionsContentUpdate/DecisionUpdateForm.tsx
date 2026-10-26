import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { editDecisionsContentService } from "@/services/content/decisions";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { decisionsSchema } from "../../decisions.schema";
import { IDecision } from "../../decisionsContent.type";
import { decisionsContentInputs } from "../decisionsContent.inputs";

type Props = {
  decision: IDecision;
  onClose: () => void;
  onSuccess?: () => void;
  isView?: boolean;
  onEdit?: () => void;
};

export default function DecisionUpdateForm({
  decision,
  onClose,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(decisionsSchema),
    defaultValues: {
      title: decision?.title,
      description: decision?.description,
      published_at: decision?.published_at
        ? new Date(decision?.published_at?.date)
        : undefined,
      file: decision?.file,
    },
    disabled: isView,
  });
  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        if (key === "file" && value?.id) return;
        appendFormData(formData, key, value);
      });

      return editDecisionsContentService({
        sendData: formData,
        id: decision?.id,
      });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-decisions-content"],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-decisions-content", decision?.id],
        });
        onSuccess?.();
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل بيانات القرار",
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

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <DynamicForm inputs={decisionsContentInputs} />

        <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
          {isView && onEdit ? (
            <Button
              loading={isPending}
              onClick={onEdit}
              variant="contained"
              fullWidth
              key="view-edit-btn"
            >
              تعديل
            </Button>
          ) : (
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
              key="edit-btn"
            >
              حفظ التغييرات
            </Button>
          )}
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
  );
}
