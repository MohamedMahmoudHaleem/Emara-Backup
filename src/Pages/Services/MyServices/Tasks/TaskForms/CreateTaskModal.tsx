import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import TaskForm from "./TaskForm";

const schema = yup.object({
  title: yup.string().trim().required("هذا الحقل مطلوب"),
  description: yup.string().trim().optional(),
  assigned_to_id: yup.number().required("هذا الحقل مطلوب"),
  reviewer_id: yup.number().required("هذا الحقل مطلوب"),
  deadline: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .required("هذا الحقل مطلوب"),
  status: yup.string().trim().required("هذا الحقل مطلوب"),
  attachments: yup
    .array(
      yup
        .mixed()
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value) return true;
            return value && value.size <= 2 * 1024 * 1024;
          }
        )
        .test(
          "file_format",
          "صيغة الملف غير مدعومة",
          (value: any) => {
            if (!value) return true;
            return value && SUPPORTED_FORMATS.includes(value.type);
          }
        )
    )
    .optional(),
});

type Props = { open?: { status?: string }; onClose: () => void };

export default function CreateTaskModal({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createTaskService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء مهمة جديدة.",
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

  const methods = useForm({
    resolver: yupResolver(schema),
    disabled: isPending,
  });

  const { handleSubmit, reset, setError } = methods;

  useEffect(() => {
    reset({ status: open?.status || "todo" });
  }, [open?.status, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  return (
    <CustomModal
      open={!!open}
      onClose={onClose}
      title="إنشاء مهمة"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <TaskForm isLoading={isPending} onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
