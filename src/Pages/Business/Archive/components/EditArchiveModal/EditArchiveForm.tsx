import { updateArchiveService } from "@/services/archives";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDateServer } from "@/utils/helpers/formatDateServer";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TArchiveRequest } from "../../archive.types";
import ArchiveRequestForm from "../ArchiveRequestForm";

const schema = yup.object({
  file_name: yup.string().max(255, "اسم الملف طويل جداً").optional(),
  type: yup
    .string()
    .optional()
    .oneOf(
      [
        "annual_reports",
        "policies",
        "financial",
        "contracts",
        "administrative_decisions",
        "other",
      ],
      "نوع الأرشفة غير صالح"
    ),
  status: yup
    .string()
    .optional()
    .oneOf(["archived", "unarchived"], "حالة الملف غير صالحة"),
  archived_at: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "تنسيق التاريخ يجب أن يكون YYYY-MM-DD")
    .required("التاريخ مطلوب"),
  description: yup.string().max(1000, "الوصف طويل جداً").optional(),
  attachment: yup
    .mixed()
    .optional()
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value || value?.id) return true;
        return value && value.size <= 2 * 1024 * 1024;
      }
    ),
});

interface Props {
  request: TArchiveRequest;
  editing?: boolean;
  onClose: () => void;
}

export default function EditArchiveForm({ request, editing, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      file_name: request?.file_name || "",
      type: request?.type?.value || "",
      status: request?.status?.value || "",
      archived_at: formatDateServer(request?.archived_at),
      description: request?.description || "",
      // Todo: ts interface for the form @Mojanad
      attachment: request?.attachment || (null as any),
    },
    disabled: !isEditing,
  });
  const { handleSubmit } = methods;

  const onSubmit = handleSubmit((data) => {
    editArchiveRequest.mutate(data);
  });

  const editArchiveRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        if (key === "attachment" && value?.id) {
          return;
        }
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
        toast.success({
          title: "تم تعديل الملف بنجاح",
          msg: "تم تعديل ملف مؤرشف.",
        });

        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <ArchiveRequestForm
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}

