import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import SubTaskModal from "./Subtasks/Subtask/SubTaskModal/SubTaskModal";
import TaskForm from "./TaskForm";
const subTaskSchema = yup.object({
  title: yup.string().trim().required("هذا الحقل مطلوب"),
  description: yup.string().trim().optional(),
  assigned_to_id: yup.number().optional(),
  reviewer_id: yup.number().optional(),
  deadline: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .optional(),
      time: yup.date().typeError("التاريخ غير صالح").optional(),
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
    ),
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

const schema = yup.object({
  title: yup.string().trim().required("هذا الحقل مطلوب"),
  description: yup.string().trim().optional(),
  assigned_to_id: yup.number().required("هذا الحقل مطلوب"),
  reviewer_id: yup.number().required("هذا الحقل مطلوب"),
  deadline: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .required("هذا الحقل مطلوب"),
      time: yup
        .date()
        .typeError("التاريخ غير صالح")
        .required("وقت الاجتماع مطلوب"),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (deadline: { time: Date; date: Date }) {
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
          },
        )
        .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
          if (!value) return true;
          return value && SUPPORTED_FORMATS.includes(value.type);
        }),
    )
    .optional(),
  subtasks: yup.array(subTaskSchema).optional(),
});

type Props = { open?: { status?: string }; onClose: () => void };

export default function CreateTaskModal({ open, onClose }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const [isEditingSub, setIsEditingSub] = useState<{
    subTask: {
      title: string;
      status: string;
    };
    index: number;
  }>();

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
          title: "تمت الإضافة بنجاح!",
          msg: "تم إضافة المهمة الجديدة الخاصة بك",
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

  const { handleSubmit, reset, setError, setValue } = methods;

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
      {isEditingSub && (
        <SubTaskModal
          open={isEditingSub}
          formSubmit={(v: any) =>
            setValue(`subtasks.${isEditingSub?.index}`, v)
          }
          onClose={() => setIsEditingSub(undefined)}
        />
      )}
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <TaskForm
            isLoading={isPending}
            onClose={onClose}
            setIsEditingSub={setIsEditingSub}
          />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
