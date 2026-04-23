import { Box, MenuItem, Select } from "@mui/material";
import { useFormContext } from "react-hook-form";

type Props = { index: number };

export default function StatusSelect({ index }: Props) {
  const { register } = useFormContext();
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
          not_done: "#E5E7EB",
          todo: "#EFF8FF",
          in_progress: "#FFFAEB",
          done: "#ECFDF3",
        }[status],
      }}
      renderValue={(v: string) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 10,
              height: 10,
              backgroundColor: {
                not_done: "#4D5761",
                todo: "#175CD3",
                in_progress: "#DBA102",
                done: "#067647",
              }[v],
              borderRadius: "50%",
            }}
          ></Box>
          {
            {
              not_done: "لم تنفذ بعد",
              todo: "قيد التنفيذ",
              in_progress: "تحت المراجعة",
              done: "مكتملة",
            }[v]
          }
        </Box>
      )}
    >
      {/* <MenuItem value="not_done">لم تنفذ بعد</MenuItem> */}
      <MenuItem value={"todo"}>قيد التنفيذ</MenuItem>
      <MenuItem value={"in_progress"}>تحت المراجعة</MenuItem>
      <MenuItem value={"done"}>مكتملة</MenuItem>
    </Select>
  );
}
