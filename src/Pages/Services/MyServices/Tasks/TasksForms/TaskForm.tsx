import { AsyncSelect } from "@/Components/AsyncSelect";
import CustomInput from "@/Components/CustomInput";
import FileInput from "@/Components/FileInput/FileInput";
import { getUsersService } from "@/services/users";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

type Props = { onClose: () => void };

export default function TaskForm({ onClose }: Props) {
  const toast = useToaster();
  const { control } = useFormContext();

  return (
    <div>
      <CustomInput fullWidth label="اسم المهمة" placeholder="اسم المهمة" />

      <Grid container sx={{ my: 2 }} spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="assigned_to_id"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                fetchItems={getUsersService}
                label="المسؤول عن المهمة"
                renderLabel={(option) => option.name}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <CustomInput
            fullWidth
            label="تاريخ الإستحقاق"
            placeholder="تاريخ الإستحقاق"
          />
        </Grid>
      </Grid>

      <Controller
        name="assigned_to_id"
        control={control}
        render={({ field }) => (
          <AsyncSelect
            {...field}
            fetchItems={getUsersService}
            label="المتابع المباشر للمهمة"
            renderLabel={(option) => option.name}
            sx={{ mb: 2 }}
          />
        )}
      />

      <CustomInput
        fullWidth
        label="وصف المهمة"
        placeholder="وصف المهمة"
        rows={4}
        multiline
      />

      <FileInput id="file" control={control} />

      <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        <Button
          onClick={() => {
            toast.success({
              msg: "تم إنشاء المهمة الخاصة بك بنجاح",
              title: "تم إنشاء مهمة جديدة بنجاح!",
            });
            onClose();
          }}
          variant="contained"
          fullWidth
          style={{ maxWidth: "184px" }}
        >
          إنشاء
        </Button>
        <Button
          onClick={onClose}
          variant="outlined"
          fullWidth
          style={{ maxWidth: "184px" }}
        >
          إلغاء
        </Button>
      </Box>
    </div>
  );
}
