import CustomInput from "@/Components/CustomInput";
import DateInput from "@/Components/DateInput";
import { RichTextEditor } from "@/Components/RichTextEditor";
import { FormHelperText, Stack, Typography } from "@mui/material";
import { Control, Controller } from "react-hook-form";
import type { RichTextImageUploadResult } from "@/Components/RichTextEditor";

export function StaticPageContent({
  control,
  readOnly = false,
  isEditMode = false,
  onImageUpload,
  onImageDelete,
}: {
  control: Control<any>;
  readOnly?: boolean;
  isEditMode?: boolean;
  onImageUpload?: (file: File) => Promise<RichTextImageUploadResult>;
  onImageDelete?: (fileId: string | number) => void | Promise<void>;
}) {
  return (
    <Stack
      gap="8px"
      sx={{
        background: "#fff",
        borderRadius: "16px",
        p: "16px",
      }}
    >
      <Controller
        name="title"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <CustomInput
              {...field}
              value={field.value ?? ""}
              label="عنوان الصفحة"
              placeholder="أدخل عنوان الصفحة"
              required
              fullWidth
              disabled={readOnly}
            />
            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", m: 0 }}>
                {fieldState.error.message}
              </FormHelperText>
            )}
          </>
        )}
      />

      {!readOnly && (
        <Controller
          name="published_at"
          control={control}
          render={({ field, fieldState }) => (
            <DateInput
              {...field}
              label="تاريخ النشر"
              required
              disablePast={!isEditMode}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
            />
          )}
        />
      )}

      <Controller
        name="content"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Typography variant="body2" color="text.primary" mb={1}>
              {!readOnly && (
                <Typography component="span" color="error" mr={0.5}>
                  *
                </Typography>
              )}
              محتوى الصفحة
            </Typography>

            <RichTextEditor
              value={field.value ?? ""}
              onChange={field.onChange}
              editable={!readOnly}
              showToolbar={!readOnly}
              minHeight={240}
              placeholderText="أدخل محتوى الصفحة"
              onImageUpload={onImageUpload}
              onImageDelete={onImageDelete}
            />

            {fieldState.error && (
              <FormHelperText sx={{ color: "error.main", m: 0 }}>
                {fieldState.error.message}
              </FormHelperText>
            )}
          </>
        )}
      />
    </Stack>
  );
}
