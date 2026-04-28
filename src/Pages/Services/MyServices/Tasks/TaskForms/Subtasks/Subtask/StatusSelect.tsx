import { editTaskService } from "@/services/tasks";
import { Box, MenuItem, Select } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useFormContext, useWatch } from "react-hook-form";
import { ISubTask } from "../../../types/tasks.type";
import useToaster from "@/utils/hooks/useSnackbar";
import { appendFormData } from "@/utils/helpers/appendFormData";

type Props = { index: number; subTask: ISubTask };

export default function StatusSelect({ index, subTask }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const { register, control } = useFormContext();

  const subTaskForm = useWatch({
    control,
    name: `subtasks.${index}`,
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: { status: string }) => {
      const formData = new FormData();

      Object.entries({ ...subTaskForm, ...submitData }).forEach(
        ([key, value]) => {
          appendFormData(formData, key, value);
        },
      );
      return editTaskService({ sendData: formData, id: subTask?.id });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-tasks"] });
        queryClient.invalidateQueries({
          queryKey: ["show-task", subTask?.task_id],
        });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم تعديل المهمة.",
        });
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <Select
      {...{
        ...register(`subtasks.${index}.status`),
        onChange: (v) => {
          register(`subtasks.${index}.status`).onChange(v);
          if (subTask?.id) mutate({ status: v?.target?.value as string });
        },
      }}
      value={subTaskForm?.status}
      disabled={isPending}
      defaultValue="todo"
      sx={{
        borderRadius: "9999px",
        "& .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          border: "none",
        },
        backgroundColor: {
          todo: "#E5E7EB",
          in_progress: "#EFF8FF",
          under_review: "#FFFAEB",
          done: "#ECFDF3",
        }[subTaskForm?.status as string],
        ml: 1,
      }}
      renderValue={(v: unknown) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              backgroundColor: {
                todo: "#4D5761",
                in_progress: "#175CD3",
                under_review: "#DBA102",
                done: "#067647",
              }[v as string],
              borderRadius: "50%",
            }}
          ></Box>
          {
            {
              todo: "لم تنفذ بعد",
              in_progress: "قيد التنفيذ",
              under_review: "تحت المراجعة",
              done: "مكتملة",
            }[v as string]
          }
        </Box>
      )}
    >
      <MenuItem value="todo">لم تنفذ بعد</MenuItem>
      <MenuItem value={"in_progress"}>قيد التنفيذ</MenuItem>
      <MenuItem value={"under_review"}>تحت المراجعة</MenuItem>
      <MenuItem value={"done"}>مكتملة</MenuItem>
    </Select>
  );
}
