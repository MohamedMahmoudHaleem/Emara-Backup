import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, FormControlLabel, Grid, Stack } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import CustomInput from "@/Components/CustomInput";
import CustomModal from "@/Components/CustomModal";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { createShareFileService } from "@/services/shareFiles";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { type ShareFileFormValues } from "../shareFiles.types";
import CustomCheckbox from "@/Components/CustomCheckbox";

const schema: yup.ObjectSchema<ShareFileFormValues> = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الملف مطلوب"),
  description: yup
    .string()
    .trim()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
  attachment: yup
    .mixed<File>()
    .required("الملف مطلوب")
    .test("file-size", "يجب ألا يتجاوز حجم الملف 2 ميجابايت", (value) => {
      if (!value || !(value instanceof File)) {
        return false;
      }
      return value.size <= 2 * 1024 * 1024;
    }),
  is_favorite: yup.boolean().required(),
});

type Props = {
  open: boolean;
  onClose: () => void;
};

const defaultValues: ShareFileFormValues = {
  title: "",
  description: "",
  attachment: null,
  is_favorite: false,
};

export default function UploadFileModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm<ShareFileFormValues>({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (!open) {
      reset(defaultValues);
    }
  }, [open, reset]);

  const uploadMutation = useMutation({
    mutationFn: async (formValues: ShareFileFormValues) => {
      const formData = new FormData();

      appendFormData(formData, "title", formValues.title);
      appendFormData(formData, "description", formValues.description);
      appendFormData(formData, "is_favorite", formValues.is_favorite);

      if (formValues.attachment instanceof File) {
        formData.append("attachment", formValues.attachment);
      }

      return await createShareFileService({ sendData: formData });
    },
    onSuccess: (response) => {
      if (response?.code === 200 || response?.success) {
        queryClient.invalidateQueries({
          queryKey: ["share-files"],
        });
        toast.success({
          title: "تم رفع الملف",
          msg: "تم رفع الملف بنجاح.",
        });
        reset(defaultValues);
        onClose();
        return;
      }

      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: response?.message ?? "تعذر رفع الملف. حاول مرة أخرى.",
      });
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر رفع الملف. حاول مرة أخرى.",
      });
    },
  });

  const onSubmit = handleSubmit((formValues) => {
    uploadMutation.mutate(formValues);
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="إضافة ملف جديد"
      icon={
        <SvgColor
          src="/assets/images/icons/document.svg"
          width={24}
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <Box component="form" onSubmit={onSubmit}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <FileInput
                id="attachment"
                required
                control={control}
                accept={ACCEPTED_FILE_TYPES}
                errorMessage={errors?.attachment?.message}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomInput
                fullWidth
                required
                label="عنوان الملف"
                placeholder="أدخل عنوان الملف"
                {...register("title")}
                helperText={errors?.title?.message}
                error={!!errors?.title?.message}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Controller
                name="description"
                control={control}
                render={({ field }) => (
                  <CustomInput
                    fullWidth
                    label="الوصف"
                    required
                    placeholder="أدخل وصف الملف"
                    rows={4}
                    multiline
                    {...field}
                    helperText={errors?.description?.message}
                    error={!!errors?.description?.message}
                  />
                )}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <Controller
                name="is_favorite"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    {...field}
                    onChange={(_, checked) => {
                      field.onChange(checked);
                    }}
                    control={
                      <CustomCheckbox
                        checked={field?.value}
                        sx={{ p: 0, mr: 1 }}
                      />
                    }
                    label={"إضافة كمفضلة"}
                    style={{ margin: 0 }}
                  />
                )}
              />
            </Grid>
          </Grid>

          <Stack direction="row" gap={2} sx={{ mt: 3 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              loading={uploadMutation.isPending}
            >
              رفع الملف
            </Button>
            <Button
              type="button"
              variant="outlined"
              fullWidth
              onClick={onClose}
              disabled={uploadMutation.isPending}
            >
              إغلاق
            </Button>
          </Stack>
        </Box>
      </FormProvider>
    </CustomModal>
  );
}
