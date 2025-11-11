import { editTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { ITask } from "../../types/tasks.type";
import TaskForm from "../TaskForm";

const schema = yup.object({
  title: yup.string().required("هذا الحقل مطلوب"),
  description: yup.string().optional(),
  assigned_to_id: yup.number().required("هذا الحقل مطلوب"),
  reviewer_id: yup.number().required("هذا الحقل مطلوب"),
  deadline: yup.date().required("هذا الحقل مطلوب"),
  status: yup.string().required("هذا الحقل مطلوب"),
  attachments: yup
    .array(
      yup
        .mixed()
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value || value?.id) return true;
            return value && value.size <= 2 * 1024 * 1024;
          }
        )
    )
    .optional(),
});

type Props = { onClose: () => void; task: ITask; editing?: boolean };

export default function ShowTask({ onClose, task, editing }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const [isEditing, setIsEditing] = useState(editing);

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editTaskService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم تعديل المهمة.",
        });
        reset();
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: task?.title,
      description: task?.description,
      assigned_to_id: task?.assigned_to?.id,
      reviewer_id: task?.reviewer?.id,
      deadline: new Date(task?.deadline?.string),
      status: task?.status?.value,
      attachments: task?.attachments,
    },
    disabled: isPending || !isEditing,
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });
  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <TaskForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
