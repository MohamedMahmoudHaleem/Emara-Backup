import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { editFAQContentService } from "@/services/content/faqs";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { faqUpdateSchema } from "../../faq.schema";
import { toLocalStartOfDay } from "@/utils/helpers/toLocalStartOfDay";
import { IFAQContent } from "../../faqContent.type";
import { faqContentInputs } from "../faqContent.inputs";
import { buildFAQPayload } from "../faqContent.payload";

type Props = {
  faqContent: IFAQContent;
  onClose: () => void;
  onSuccess?: () => void;
  isView?: boolean;
  onEdit?: () => void;
};

export default function FAQUpdateForm({
  faqContent,
  onClose,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const currentPublishedAt =
    toLocalStartOfDay(faqContent?.published_at?.date) ?? getTodayDate();

  const methods = useForm({
    resolver: yupResolver(faqUpdateSchema(currentPublishedAt)),
    defaultValues: {
      question: faqContent?.question,
      answer: faqContent?.answer,
      published_at: currentPublishedAt,
    },
    disabled: isView,
  });

  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      return editFAQContentService({
        sendData: buildFAQPayload(submitData),
        id: faqContent?.id,
      });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-faq-content"] });
        onSuccess?.();
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل بيانات السؤال",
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
        <DynamicForm inputs={faqContentInputs} />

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
