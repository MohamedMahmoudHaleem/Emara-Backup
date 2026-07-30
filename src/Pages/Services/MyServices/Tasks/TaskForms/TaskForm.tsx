import { AsyncSelect } from "@/Components/AsyncSelect";
import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import FileInput from "@/Components/FileInput/FileInput";
import TimeInput from "@/Components/TimeInput";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { getUsersService } from "@/services/users";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { ITaskForm } from "../types/tasks.type";
import SubTasks from "./Subtasks/SubTasks";

type Props = {
  onClose: () => void;
  btnClick?: () => void;
  btnText?: string;
  isLoading?: boolean;
  inputs?: React.ReactNode;
  setIsEditingSub: any;
};

export default function TaskForm({
  onClose,
  btnClick,
  btnText = "إنشاء",
  isLoading,
  inputs,
  setIsEditingSub,
}: Props) {
  const {
    control,
    register,
    formState: { errors },
    setValue,
    watch,
  } = useFormContext<ITaskForm>();

  return (
    <div>
      <CustomInput
        {...register("title")}
        fullWidth
        label="اسم المهمة"
        placeholder="اسم المهمة"
        required
        error={!!errors?.title}
        helperText={errors?.title?.message}
      />

      <Grid container sx={{ my: 2 }} spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="assigned_to_id"
            control={control}
            render={({ field }) => (
              <AsyncSelect
                {...field}
                fetchItems={getUsersService}
                label="المسؤول عن المهمة"
                renderLabel={(option) => option.name}
                required
                error={!!errors?.assigned_to_id}
                helperText={errors?.assigned_to_id?.message}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="deadline.date"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ الإستحقاق"
                disablePast
                required
                error={!!errors?.deadline}
                helperText={errors?.deadline?.message}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <Controller
            name="deadline.time"
            control={control}
            render={({ field }) => (
              <TimeInput
                {...field}
                label="وقت الإستحقاق"
                required
                error={!!errors?.deadline}
                helperText={errors?.deadline?.message}
                disablePast={
                  watch("deadline.date") &&
                  watch("deadline.date")?.toDateString() ===
                    new Date().toDateString()
                }
              />
            )}
          />
        </Grid>
      </Grid>

      <Controller
        name="reviewer_id"
        control={control}
        render={({ field }) => (
          <AsyncSelect
            {...field}
            fetchItems={getUsersService}
            label="المتابع المباشر للمهمة"
            renderLabel={(option) => option.name}
            required
            sx={{ mb: 2 }}
            error={!!errors?.reviewer_id}
            helperText={errors?.reviewer_id?.message}
          />
        )}
      />

      <CustomInput
        fullWidth
        label="وصف المهمة"
        placeholder="وصف المهمة"
        {...register("description")}
        rows={4}
        multiline
        error={!!errors?.description}
        helperText={errors?.description?.message}
      />

      <FileInput
        id="attachments"
        multiple
        control={control}
        errorMessage={errors?.attachments?.[0]?.message}
        accept={ACCEPTED_FILE_TYPES}
        setDeletedFiles={(id: number) =>
          setValue("deleted_attachment_ids", [
            ...(watch("deleted_attachment_ids") || []),
            id,
          ])
        }
      />

      <SubTasks setIsEditingSub={setIsEditingSub} />

      {inputs}

      <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        {btnClick ? (
          <Button
            type="button"
            variant="contained"
            fullWidth
            onClick={btnClick}
            key="btn"
          >
            {btnText}
          </Button>
        ) : (
          <Button
            loading={isLoading}
            type="submit"
            variant="contained"
            fullWidth
          >
            {btnText}
          </Button>
        )}
        {onClose && (
          <Button
            disabled={isLoading}
            onClick={onClose}
            variant="outlined"
            fullWidth
          >
            إغلاق
          </Button>
        )}
      </Box>
    </div>
  );
}
