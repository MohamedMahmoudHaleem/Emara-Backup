import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import { useEnums } from "@/Contexts/EnumsContext/EnumsContext";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Grid,
  Typography,
} from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { INotesForm } from "../note.type";
import CustomCheckbox from "@/Components/CustomCheckbox";
interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
}
export default function NotesForm({
  onClose,
  btnClick,
  btnText = "إرسال",
  isLoading,
}: Props) {
  const { enums, isLoading: isLoadingEnums } = useEnums();

  const {
    control,
    formState: { errors },
  } = useFormContext<INotesForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <CustomInput
                required
                fullWidth
                label="عنوان الملاحظة"
                {...field}
                helperText={errors?.title?.message}
                error={!!errors?.title}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <CustomSelect
                {...field}
                loading={isLoadingEnums}
                label="نوع الملاحظة"
                options={enums?.notes?.type}
                helperText={errors?.type?.message}
                error={!!errors?.type}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <CustomInput
                fullWidth
                label="وصف الملاحظة"
                required
                rows={4}
                multiline
                {...field}
                helperText={errors?.description?.message}
                error={!!errors?.description}
              />
            )}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="is_pinned"
            defaultValue={false}
            control={control}
            render={({ field }) => {
              const { disabled, onChange, ...fieldProps } = field;
              return (
                <FormControl error={!!errors.is_pinned} component="fieldset">
                  <FormControlLabel
                    sx={{ cursor: disabled ? "default" : "pointer" }}
                    control={
                      <CustomCheckbox
                        {...fieldProps}
                        checked={!!field.value}
                        sx={{
                          p: 0,
                          ml: 1,
                          cursor: disabled ? "default" : "pointer",
                        }}
                        onChange={disabled ? () => {} : onChange}
                      />
                    }
                    label={
                      <Typography
                        sx={{
                          paddingLeft: 1,
                        }}
                      >
                        إضافة كمثبتة
                      </Typography>
                    }
                    style={{ margin: 0 }}
                  />
                  {errors.is_pinned && (
                    <FormHelperText>{errors.is_pinned.message}</FormHelperText>
                  )}
                </FormControl>
              );
            }}
          />
        </Grid>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="is_favorite"
            defaultValue={false}
            control={control}
            render={({ field }) => {
              const { disabled, onChange, ...fieldProps } = field;
              return (
                <FormControl error={!!errors.is_pinned} component="fieldset">
                  <FormControlLabel
                    sx={{ cursor: disabled ? "default" : "pointer" }}
                    control={
                      <CustomCheckbox
                        {...fieldProps}
                        checked={!!field.value}
                        sx={{
                          p: 0,
                          ml: 1,
                          cursor: disabled ? "default" : "pointer",
                        }}
                        onChange={disabled ? () => {} : onChange}
                      />
                    }
                    label={
                      <Typography
                        sx={{
                          paddingLeft: 1,
                        }}
                      >
                        إضافة كمفضلة
                      </Typography>
                    }
                    style={{ margin: 0 }}
                  />
                  {errors.is_favorite && (
                    <FormHelperText>
                      {errors?.is_favorite.message}
                    </FormHelperText>
                  )}
                </FormControl>
              );
            }}
          />
        </Grid>
      </Grid>
      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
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
    </>
  );
}
