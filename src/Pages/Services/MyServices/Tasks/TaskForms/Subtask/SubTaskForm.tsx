import { SvgColor } from "@/Components/SvgColor";
import { Avatar, Box, Button, Typography } from "@mui/material";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import SubTaskTitleInput from "./SubTaskTitleInput";

export default function SubTaskForm() {
  const { control } = useFormContext<{
    sub_tasks: { title?: string }[];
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
          onClick={() => append({})}
        >
          إنشاء مهمة فرعية
        </Button>
      </Box>

      <Box sx={{ pt: 2.5 }}>
        {fields?.map((field, i) => {
          const title = subTasks[i]?.title;
          return (
            <Box key={field?.id} sx={{ mb: 2 }}>
              {title ? (
                <Box
                  sx={{
                    p: 2,
                    borderRadius: 16,
                    backgroundColor: "#F9FAFB",
                    display: "flex",
                    justifyContent: "space-between",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Avatar
                      src={"/assets/images/Image.svg"}
                      style={{
                        width: 32,
                        height: 32,
                        marginLeft: 5,
                        border: "2px solid #E5E7EB",
                      }}
                    />
                    <Button>
                      <img
                        src="/assets/images/icons/drop.svg"
                        style={{ rotate: "90deg" }}
                        alt=""
                      />
                    </Button>
                  </Box>

                  <Typography fontWeight={700}>{title}</Typography>
                </Box>
              ) : (
                <SubTaskTitleInput index={i} remove={remove} />
              )}
            </Box>
          );
        })}
      </Box>
    </>
  );
}
