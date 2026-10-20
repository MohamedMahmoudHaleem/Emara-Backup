import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { newsContentInputs } from "../newsContent.inputs";
import { INewsContent } from "../../newsContent.type";
import { editNewsContentService } from "@/services/content/news";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  title: yup
    .string()
    .max(255, "العنوان طويل جداً")
    .trim()
    .required("العنوان مطلوب"),
  content: yup
    .string()
    .max(5000, "المحتوى طويل جداً")
    .trim()
    .required("المحتوى مطلوب"),
  published_at: yup
    .date()
    .typeError("تاريخ النشر مطلوب")
    .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
    .required("تاريخ النشر مطلوب"),
  unpublished_at: yup
    .date()
    .typeError("تاريخ إلغاء النشر مطلوب")
    .optional()
    .min(
      yup.ref("published_at"),
      "تاريخ إلغاء النشر يجب أن يكون بعد تاريخ النشر",
    ),
  featured_image: yup
    .mixed()
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value || value?.id) return true;
        return value && value.size <= 2 * 1024 * 1024;
      },
    )
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (!value || value?.id) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    })
    .required("الصورة مطلوبة"),
});

type Props = {
  newsContent: INewsContent;
  onClose: () => void;
  onSuccess?: () => void;
  isView?: boolean;
  onEdit?: () => void;
};

export default function NewsContentUpdateForm({
  newsContent,
  onClose,
  onSuccess,
  isView,
  onEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: newsContent?.title,
      content: newsContent?.content,
      published_at: new Date(newsContent?.published_at?.date),
      unpublished_at: newsContent?.unpublished_at
        ? new Date(newsContent?.unpublished_at?.date)
        : undefined,
      featured_image: newsContent?.featured_image,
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
        if (key === "featured_image" && value?.id) return;
        appendFormData(formData, key, value);
      });

      return editNewsContentService({
        sendData: formData,
        id: newsContent?.id,
      });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-newsContents"] });
        queryClient.invalidateQueries({
          queryKey: ["show-newsContent", newsContent?.id],
        });
        onSuccess?.();
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل بيانات الإدارة",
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
        <DynamicForm inputs={newsContentInputs} />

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
