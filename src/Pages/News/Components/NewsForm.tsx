import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import { Box, Button, Grid } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";
import { TEmirateNewsForm, TGovernmentNewsForm, TNewsType } from "./news.type";
import FileInput from "@/Components/FileInput/FileInput";

interface Props {
  btnText?: string;
  onClose?: () => void;
  btnClick?: () => void;
  isLoading: boolean;
  type: TNewsType;
}
export default function NewsForm({
  onClose,
  btnText = "إرسال",
  btnClick,
  isLoading,
  type,
}: Props) {
  const {
    control,
    formState: { errors },
  } = useFormContext<TEmirateNewsForm | TGovernmentNewsForm>();

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12 }}>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <CustomInput
                label="اسم الخبر"
                required
                fullWidth
                {...field}
                helperText={errors?.title?.message}
                error={!!errors?.title?.message}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Controller
            name="content"
            control={control}
            render={({ field }) => (
              <CustomInput
                label="محتوى الخبر"
                required
                fullWidth
                {...field}
                helperText={errors?.content?.message}
                error={!!errors?.content?.message}
              />
            )}
          />
        </Grid>

        {type === "governorate" && (
          <Grid size={{ xs: 12 }}>
            <Controller
              name="governorate_name"
              control={control}
              render={({ field }) => (
                <CustomInput
                  label="المحافظة"
                  required
                  fullWidth
                  {...field}
                  helperText={errors?.governorate_name?.message}
                  error={!!errors?.governorate_name?.message}
                />
              )}
            />
          </Grid>
        )}

        <Grid size={{ xs: 12 }}>
          <Controller
            name="published_at"
            control={control}
            render={({ field }) => (
              <DateInput
                {...field}
                label="تاريخ الخبر"
                required
                helperText={errors.published_at?.message}
                error={!!errors.published_at}
                sx={{ width: "fullWidth" }}
              />
            )}
          />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <FileInput
            id="featured_image"
            control={control}
            errorMessage={errors?.featured_image?.message}
            accept={{ "image/*": [".png", ".jpg", ".jpeg", ".webp", ".svg"] }}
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
