import CustomInput from "@/Components/CustomInput";
import { UseFieldArrayRemove, useFormContext } from "react-hook-form";
import { Box, Button } from "@mui/material";
import { useState } from "react";

type Props = { index: number; remove: UseFieldArrayRemove };

const titleError = "هذا الحقل مطلوب";

export default function SubTaskTitleInput({ index, remove }: Props) {
  const { setValue } = useFormContext();
  const [title, setTitle] = useState<string>();
  const [error, setError] = useState(false);

  const onSubmit = () => {
    if (!title?.trim()) {
      return setError(true);
    }
    setValue(`sub_tasks.${index}.title`, title);
  };

  return (
    <>
      <CustomInput
        value={title}
        onChange={(e) => {
          setTitle(e?.target?.value);
          if (error) setError(false);
        }}
        fullWidth
        placeholder="اسم المهمة الفرعية"
        required
        error={error}
        helperText={error && titleError}
      />

      <Box mt={2}>
        <Button
          onClick={onSubmit}
          sx={{ mr: 1, backgroundColor: "#F3F4F6", color: "#000" }}
        >
          اضافة
        </Button>
        <Button sx={{ color: "#000" }} onClick={() => remove(index)}>
          إلغاء
        </Button>
      </Box>
    </>
  );
}
