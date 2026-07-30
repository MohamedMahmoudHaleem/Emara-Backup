import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { updateArchiveService } from "@/services/archives";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDateServer } from "@/utils/helpers/formatDateServer";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TArchiveRequest } from "../../archive.types";
import ArchiveRequestForm from "../ArchiveRequestForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  file_name: yup.string().trim().max(255, "اسم الملف طويل جداً").optional(),
  type: yup.string().trim().optional(),
  status: yup.string().trim().optional(),
  archived_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
    .required("التاريخ مطلوب"),
  description: yup.string().trim().max(1000, "الوصف طويل جداً").optional(),
  attachment: yup
    .mixed()
    .optional()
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
    }),
});

interface Props {
  request: TArchiveRequest;
  editing?: boolean;
  onClose: () => void;
}

export default function EditArchiveForm({ request, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      file_name: request?.file_name || "",
      type: request?.type?.value || "",
      status: request?.status?.value || "",
      archived_at: formatDateServer(request?.archived_at?.string),
      description: request?.description || "",
      attachment: request?.attachment,
    },
    disabled: true,
  });
  const { handleSubmit, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return updateArchiveService({
        sendData: formData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-archives"] });
        invalidateChartQueries(queryClient, "archives");
        toast.success({
          title: "تم تعديل الملف بنجاح",
          msg: "تم تعديل ملف مؤرشف.",
        });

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
        <ArchiveRequestForm
          isLoading={isPending}
          onClose={onClose}
          {...{
            btnClick: () => window?.open(request?.attachment?.url),
            btnText: "تحميل الملف",
          }}
        />
      </form>
    </FormProvider>
  );
}
