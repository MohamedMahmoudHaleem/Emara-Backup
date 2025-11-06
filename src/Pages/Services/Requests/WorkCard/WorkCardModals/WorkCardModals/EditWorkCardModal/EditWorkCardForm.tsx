import { editWorkCardRequestService } from "@/services/workCard";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TWorkCardRequest } from "../../../workCard.type";
import WorkCardRequestForm from "../WorkCardRequestForm";

const schema = yup.object({
  employee_name: yup.string().max(255, "اسم الموظف طويل جداً").optional(),

  employee_number: yup.string().max(255, "رقم الموظف طويل جداً").optional(),

  job_title: yup.string().max(255, "المسمى الوظيفي طويل جداً").optional(),

  hired_at: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "تنسيق التاريخ يجب أن يكون YYYY-MM-DD")
    .required("تاريخ التعيين مطلوب"),

  type: yup.string().optional().oneOf(["replacement", "create_new", "renewal"]),

  description: yup.string().max(255, "الوصف طويل جداً").optional(),

  attachments: yup
    .array(
      yup
        .mixed()
        .optional()
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value) return true;
            return value && value.size <= 2 * 1024 * 1024;
          }
        )
    )
    .optional(),
});
interface Props {
  request: TWorkCardRequest;
  editing?: boolean;
  onClose: () => void;
}
// Helper function to convert hired_at to YYYY-MM-DD format
const formatHiredAt = (hired_at: any): string => {
  if (!hired_at) return "";

  // If it's an object with string property
  if (typeof hired_at === "object" && hired_at.string) {
    // Extract date from "2009-01-15 00:00:00" format
    return hired_at.string.split(" ")[0];
  }

  // If it's already a string in YYYY-MM-DD format
  if (typeof hired_at === "string" && hired_at.match(/^\d{4}-\d{2}-\d{2}/)) {
    return hired_at.split(" ")[0];
  }

  // If it's a Date object
  if (hired_at instanceof Date) {
    return hired_at.toISOString().split("T")[0];
  }

  return "";
};
export default function EditWorkCardForm({ request, editing, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      employee_name: request?.employee_name || "",
      employee_number: request?.employee_number || "",
      job_title: request?.job_title || "",
      hired_at: formatHiredAt(request?.hired_at),
      type: request?.type?.value || "",
      description: request?.description || "",
      attachments: request?.attachments || [],
    },
    disabled: !isEditing,
  });

  const { handleSubmit } = methods;
  const onSubmit = handleSubmit((data) => {
    editWorkCardRequest.mutate(data);
  });
  const editWorkCardRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        if (key === "attachments") {
          return appendFormData(
            formData,
            key,
            value?.filter((v: any) => !v?.id)
          );
        }
        appendFormData(formData, key, value);
      });
      return editWorkCardRequestService({
        sendData: submitData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-work-card"] });
        toast.success({
          title: "تم التعديل بنجاح",
          msg: "تم تعديل الطلب بنجاح",
        });
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <WorkCardRequestForm
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
