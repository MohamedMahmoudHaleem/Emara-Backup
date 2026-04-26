import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { editTaskService } from "@/services/tasks";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Slider, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import StatusLinearProgress from "../../DndTasks/components/TaskItem/StatusLinearProgress";
import { ITask } from "../../types/tasks.type";
import TaskForm from "../TaskForm";
import SubTaskModal from "../Subtasks/Subtask/SubTaskModal/SubTaskModal";
const subTaskSchema = yup.object({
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
  completion_percentage: yup.number().required("هذا الحقل مطلوب"),
  subtasks: yup.array(subTaskSchema).optional(),
});

type Props = { onClose: () => void; task: ITask; editing?: boolean };

export default function ShowTask({ onClose, task, editing }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();
  const [isEditing, setIsEditing] = useState(editing);
  const [isEditingSub, setIsEditingSub] = useState<{
    subTask: {
      title: string;
      status: string;
    };
  }>();

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        
        if (key === "subtasks")
          return appendFormData(
            formData,
            key,
            value?.filter((sub: any) => !sub?.id),
          );
        appendFormData(formData, key, value);
      });

      return editTaskService({ sendData: formData, id: task?.id });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
        queryClient.invalidateQueries({ queryKey: ["show-task", task?.id] });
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
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: task?.title ?? "",
      description: task?.description ?? "",
      assigned_to_id: task?.assigned_to?.id,
      reviewer_id: task?.reviewer?.id,
      deadline: new Date(task?.deadline?.string),
      status: task?.status?.value,
      attachments: task?.attachments,
      completion_percentage: task?.completion_percentage,
      subtasks: task?.subtasks?.map((sub: any) => ({
        ...sub,
        status: sub?.status?.value,
        title: sub?.title ?? "",
        description: sub?.description ?? "",
        assigned_to_id: sub?.assigned_to?.id,
        reviewer_id: sub?.reviewer?.id,
        deadline: sub?.deadline?.string
          ? new Date(sub?.deadline?.string)
          : undefined,
      })),
    },
    disabled: isPending || !isEditing,
  });

  const { handleSubmit, reset, control, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const sliderColor = useMemo(
    () =>
      ({
        todo: "#1570EF",
        in_progress: "#DBA102",
        done: "#079455",
      })[task?.status?.value],
    [task?.status?.value],
  );

  return (
    <>
      {isEditingSub && (
        <SubTaskModal
          open={isEditingSub}
          onClose={() => setIsEditingSub(undefined)}
        />
      )}
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <TaskForm
            setIsEditingSub={setIsEditingSub}
            isLoading={isPending}
            onClose={onClose}
            {...(!isEditing
              ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
              : { btnText: "حفظ التغييرات" })}
            inputs={
              <Controller
                name="completion_percentage"
                control={control}
                render={({ field }) => (
                  <Box width={1} sx={{ pr: 1 }}>
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        mb: field?.disabled ? 1 : 0,
                      }}
                    >
                      <Typography color="text.secondary" variant="caption">
                        إنجاز المهمة
                      </Typography>
                      <Typography variant="caption" color={sliderColor}>
                        {field?.value}%
                      </Typography>
                    </Box>

                    {field?.disabled ? (
                      <StatusLinearProgress
                        variant="determinate"
                        value={field?.value}
                        status={task?.status?.value}
                      />
                    ) : (
                      <Slider
                        aria-label="Small"
                        valueLabelDisplay="auto"
                        slotProps={{ thumb: { style: { display: "none" } } }}
                        max={100}
                        min={0}
                        sx={{
                          width: 1,
                          "& .MuiSlider-track": {
                            height: 8,
                            backgroundColor: sliderColor,
                            border: sliderColor,
                          },
                          "& .MuiSlider-rail": {
                            height: 8,
                            backgroundColor: "#E5E7EB",
                          },
                        }}
                        {...field}
                      />
                    )}
                  </Box>
                )}
              />
            }
          />
        </form>
      </FormProvider>
    </>
  );
}
