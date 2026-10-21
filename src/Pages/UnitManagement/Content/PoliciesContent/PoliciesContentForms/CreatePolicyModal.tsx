import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { createPoliciesContentService } from "@/services/content/policies";
import { policiesSchema } from "../policies.schema";
import { policiesContentInputs } from "./policiesContent.inputs";

type Props = {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function CreatePolicyModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(policiesSchema),
  });

  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createPoliciesContentService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-policies-content"],
        });
        onSuccess?.();

        toast.success({
          title: "تمت الإضافة بنجاح!",
          msg: "تم إضافة سياسة جديدة",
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
    <CustomModal
      open={open}
      onClose={onClose}
      title={"إضافة سياسة"}
      icon={
        <SvgColor width={20} src="/assets/images/icons/file-settings.svg" color="#5925DC" />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm inputs={policiesContentInputs} />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              إضافة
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
