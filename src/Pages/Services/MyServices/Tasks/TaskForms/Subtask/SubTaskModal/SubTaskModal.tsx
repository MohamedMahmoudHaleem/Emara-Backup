import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import TaskForm from "./SubTaskForm";

const schema = yup.object({
  title: yup.string().trim().required("هذا الحقل مطلوب"),
  description: yup.string().trim().optional(),
  assigned_to_id: yup.number().optional(),
  reviewer_id: yup.number().optional(),
  deadline: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .optional(),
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
          },
        )
        .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
          if (!value) return true;
          return value && SUPPORTED_FORMATS.includes(value.type);
        }),
    )
    .optional(),
});

type Props = {
  open?: { subTask: { title: string; status: string }; index: number };
  onClose: () => void;
  formSubmit?: (submitData: TObject) => void;
};

export default function SubTaskModal({ open, onClose, formSubmit }: Props) {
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
    defaultValues: { ...open?.subTask },
  });

  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    if (formSubmit) {
      formSubmit(data);
      return onClose();
    }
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
