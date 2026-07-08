import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { editWorkCardRequestService } from "@/services/workCard";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDateServer } from "@/utils/helpers/formatDateServer";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TWorkCardRequest } from "../../workCard.type";
import WorkCardRequestForm from "../WorkCardRequestForm";

const schema = yup.object({
  employee_name: yup
    .string()
    .trim()
    .max(255, "اسم الموظف طويل جداً")
    .optional(),

  employee_number: yup
    .string()
    .trim()
    .max(255, "رقم الموظف طويل جداً")
    .optional(),

  job_title: yup
    .string()
    .trim()
    .max(255, "المسمى الوظيفي طويل جداً")
    .optional(),

  hired_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .required("تاريخ التعيين مطلوب"),

  type: yup.string().trim().optional(),
  description: yup.string().trim().max(255, "الوصف طويل جداً").optional(),

  attachments: yup
    .array(
      yup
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
    )
    .optional(),
});
interface Props {
  request: TWorkCardRequest;
  editing?: boolean;
  onClose: () => void;
  openEditMode: () => void;
}

export default function EditWorkCardForm({
  request,
  editing,
  onClose,
  openEditMode,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      employee_name: request?.employee_name || "",
      employee_number: request?.employee_number || "",
      job_title: request?.job_title || "",
      hired_at: formatDateServer(request?.hired_at),
      type: request?.type?.value || "",
      description: request?.description || "",
      attachments: request?.attachments || [],
    },
    disabled: !isEditing,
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

      return editWorkCardRequestService({
        sendData: formData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-work-card"] });
        queryClient.invalidateQueries({
          queryKey: ["show-work-card-request", request?.id],
        });
        toast.success({
          title: "تم التعديل بنجاح",
          msg: "تم تعديل الطلب بنجاح",
        });
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <WorkCardRequestForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? {
                btnClick: () => {
                  setIsEditing(true);
                  openEditMode();
                },
                btnText: "تعديل",
              }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
