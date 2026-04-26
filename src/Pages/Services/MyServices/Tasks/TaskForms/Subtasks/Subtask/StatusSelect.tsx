import { Box, MenuItem, Select } from "@mui/material";
import { useFormContext, useWatch } from "react-hook-form";

type Props = { index: number };

export default function StatusSelect({ index }: Props) {
  const { register, control } = useFormContext();

  const status: string = useWatch({
    control,
    name: `subtasks.${index}.status`,
  });

  return (
    <Select
      {...register(`subtasks.${index}.status`)}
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
        }[status],
        ml: 1,
      }}
      renderValue={(v: string) => (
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
              }[v],
              borderRadius: "50%",
            }}
          ></Box>
          {
            {
              todo: "لم تنفذ بعد",
              in_progress: "قيد التنفيذ",
              under_review: "تحت المراجعة",
              done: "مكتملة",
            }[v]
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
