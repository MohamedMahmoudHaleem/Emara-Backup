import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { editTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import SubTaskForm from "./SubTaskForm";

const schema = yup.object({
  title: yup.string().required("هذا الحقل مطلوب"),
  description: yup.string().nullable().optional(),
  assigned_to_id: yup.number().optional(),
  reviewer_id: yup.number().optional(),
  deadline: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .optional(),
      time: yup.date().typeError("الوقت غير صالح").optional(),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (deadline: { time?: Date; date?: Date }) {
        const date = deadline?.date;
        const time = deadline?.time;

        if (!date || !time) return true;
        if (!isToday(date)) return true;

        const selected = new Date(date);
        selected.setHours(
          time.getHours(),
          time.getMinutes(),
          time.getSeconds(),
          0,
        );

        return selected >= new Date();
      },
    )
    .optional(),
  status: yup.string().nullable().required("هذا الحقل مطلوب"),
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
  open?: {
    subTask: { title: string; status: string; id?: number; task_id?: number };
  };
  onClose: () => void;
  formSubmit?: (submitData: TObject) => void;
};

export default function SubTaskModal({ open, onClose, formSubmit }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });
      if (open?.subTask?.id)
        return editTaskService({ sendData: formData, id: open?.subTask?.id });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
       if (open?.subTask?.task_id)
         queryClient.invalidateQueries({
           queryKey: ["show-task", open?.subTask?.task_id],
         });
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
      title="إنشاء مهمة فرعية"
      paperSx={{ maxWidth: "700px" }}
      icon={
        <img src="/assets/images/icons/list.svg" style={{ width: 20 }} alt="" />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <SubTaskForm isLoading={isPending} onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
