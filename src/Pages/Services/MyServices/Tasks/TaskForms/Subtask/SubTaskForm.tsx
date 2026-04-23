import { SvgColor } from "@/Components/SvgColor";
import { Box, Button, Typography } from "@mui/material";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import Subtask from "./Subtask";
import { ISubTaskForm } from "../../types/tasks.type";

export default function SubTaskForm() {
  const { control } = useFormContext<{
    sub_tasks: Partial<ISubTaskForm>[];
  }>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "sub_tasks",
  });

  const subTasks = useWatch({ control, name: "sub_tasks" });

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <img src="/assets/images/icons/task/tasks.svg" alt="" />
          <Typography fontWeight={700} fontSize={20} sx={{ mx: 1 }}>
            المهام الفرعية
          </Typography>
          <Typography color="#6C737F">0/{fields?.length ?? 0}</Typography>
        </Box>

        <Button
          startIcon={
            <SvgColor src="/assets/images/icons/plus.svg" color="#000" />
          }
          sx={{
            backgroundColor: "#F3F4F6",
            color: "#000",
          }}
          onClick={() => append({ status: "not_done" })}
        >
          إنشاء مهمة فرعية
        </Button>
      </Box>

      <Box sx={{ pt: 2.5 }}>
        {fields?.map((field, i) => {
          const title = subTasks[i]?.title;
          return (
            <Subtask key={field?.id} title={title} remove={remove} index={i} />
          );
        })}
      </Box>
    </>
  );
}
