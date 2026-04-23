import { Box, MenuItem, Select } from "@mui/material";
import { useFormContext } from "react-hook-form";

type Props = { index: number };

export default function StatusSelect({ index }: Props) {
  const { register } = useFormContext();
  return (
    <Select
      {...register(`sub_tasks.${index}.status`)}
      defaultValue="not_done"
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
          pending: "#EFF8FF",
          under_review: "#FFFAEB",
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
                pending: "#175CD3",
                under_review: "#DBA102",
                done: "#067647",
              }[v],
              borderRadius: "50%",
            }}
          ></Box>
          {
            {
              not_done: "لم تنفذ بعد",
              pending: "قيد التنفيذ",
              under_review: "تحت المراجعة",
              done: "مكتملة",
            }[v]
          }
        </Box>
      )}
    >
      <MenuItem value="not_done">لم تنفذ بعد</MenuItem>
      <MenuItem value={"pending"}>قيد التنفيذ</MenuItem>
      <MenuItem value={"under_review"}>تحت المراجعة</MenuItem>
      <MenuItem value={"done"}>مكتملة</MenuItem>
    </Select>
  );
}
