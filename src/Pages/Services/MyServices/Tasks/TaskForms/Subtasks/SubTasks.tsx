import { SvgColor } from "@/Components/SvgColor";
import { Box, Button, Typography } from "@mui/material";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import Subtask from "./Subtask/Subtask";

export default function SubTasks({
  setIsEditingSub,
}: {
  setIsEditingSub: any;
}) {
  const {
    control,
    formState: { disabled },
  } = useFormContext<{
    subtasks: any[];
  }>();

  const { fields, append, remove } = useFieldArray({
    control,
    name: "subtasks",
    keyName: "key",
  });

  const subTasks = useWatch({ control, name: "subtasks" });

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
          <Typography color="#6C737F">
            {fields?.filter((f) => f?.status === "done")?.length ?? 0}/
            {fields?.length ?? 0}
          </Typography>
        </Box>

        {!disabled && (
          <Button
            startIcon={
              <SvgColor
                src="/assets/images/icons/plus-circle.svg"
                color="#000"
              />
            }
            sx={{
              backgroundColor: "#F3F4F6",
              color: "#000",
            }}
            onClick={() => append({ status: "todo" })}
          >
            إنشاء مهمة فرعية
          </Button>
        )}
      </Box>

      <Box sx={{ pt: 2.5 }}>
        {fields?.map((field, i) => {
          const subTask = subTasks[i];
          return (
            <Subtask
              key={field?.key}
              subTask={subTask}
              remove={remove}
              index={i}
              setIsEditingSub={setIsEditingSub}
            />
          );
        })}
      </Box>
    </>
  );
}
