import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { editCircularsContentService } from "@/services/content/circulars";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { circularsSchema } from "../../circulars.schema";
import { ICircular } from "../../circularsContent.type";
import { circularsContentInputs } from "../circularsContent.inputs";

type Props = {
  circular: ICircular;
  onClose: () => void;
  onSuccess?: () => void;
  isView?: boolean;
  onEdit?: () => void;
};

export default function CircularUpdateForm({
  circular,
  onClose,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(circularsSchema),
    defaultValues: {
      title: circular?.title,
      description: circular?.description,
      published_at: circular?.published_at
        ? new Date(circular?.published_at?.date)
        : undefined,
      file: circular?.file,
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

      return editCircularsContentService({
        sendData: formData,
        id: circular?.id,
      });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-circulars-content"],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-circulars-content", circular?.id],
        });
        onSuccess?.();
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل بيانات التعميم",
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
        <DynamicForm inputs={circularsContentInputs} />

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
