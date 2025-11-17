import { useEffect, useState } from "react";
import { Box, Button, Grid, IconButton, Stack, styled } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import CustomModal from "@/Components/CustomModal";
import CustomInput from "@/Components/CustomInput";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { createShareFileService } from "@/services/shareFiles";
import useToaster from "@/utils/hooks/useSnackbar";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { type ShareFileFormValues } from "../shareFiles.types";

const TooltipBox = styled(Box)(() => ({
  position: "absolute",
  bottom: "-45px",
  left: "50%",
  transform: "translateX(-50%)",
  backgroundColor: "#1F2A37",
  color: "#FFFFFF",
  padding: "6px 12px",
  borderRadius: "6px",
  fontSize: "12px",
  whiteSpace: "nowrap",
  zIndex: 1000,
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-6px",
    left: "50%",
    transform: "translateX(-50%)",
    width: 0,
    height: 0,
    borderLeft: "6px solid transparent",
    borderRight: "6px solid transparent",
    borderBottom: "6px solid #1F2A37",
  },
}));

const schema: yup.ObjectSchema<ShareFileFormValues> = yup.object({
  title: yup
    .string()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الملف مطلوب"),
  description: yup
    .string()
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
  const [showTooltip, setShowTooltip] = useState(false);

  const methods = useForm<ShareFileFormValues>({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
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
        title: "حدث خطأ ما",
        msg: response?.message ?? "تعذر رفع الملف. حاول مرة أخرى.",
      });
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ ما",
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
      title="رفع ملف جديد"
      icon={
        <SvgColor
          src="/assets/images/icons/document.svg"
          width={24}
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <Box sx={{ position: "absolute", top: 20, right: 200 }}>
          <Controller
            name="is_favorite"
            control={control}
            render={({ field }) => (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                  position: "relative",
                  pb: 6,
                }}
              >
                <Box
                  sx={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    width: "fit-content",
                  }}
                  onMouseEnter={() => setShowTooltip(true)}
                  onMouseLeave={() => setShowTooltip(false)}
                >
                  <IconButton
                    onClick={() => field.onChange(!field.value)}
                    sx={{
                      border: `1px solid ${
                        field.value ? "#F79009" : "#E5E7EB"
                      }`,
                      borderRadius: "4px",
                      width: "40px",
                      height: "40px",
                      padding: "8px",
                      "&:hover": {
                        borderColor: field.value ? "#F79009" : "#D1D5DB",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    <SvgColor
                      src="/assets/images/icons/Astar.svg"
                      width={20}
                      color={field.value ? "#F79009" : "#6C737F"}
                    />
                  </IconButton>
                  {showTooltip && <TooltipBox>إضافة كمفضلة</TooltipBox>}
                </Box>
                <Box
                  sx={{
                    width: "100%",
                    height: "1px",
                    borderTop: "1px dashed #E5E7EB",
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                  }}
                />
              </Box>
            )}
          />
        </Box>
        <Box component="form" onSubmit={onSubmit}>
          <Grid container spacing={2}>
            <Grid size={{ xs: 12 }}>
              <FileInput
                id="attachment"
                label="الملف"
                control={control}
                accept={{
                  "application/pdf": [".pdf"],
                  "image/*": [".png", ".jpg", ".jpeg"],
                }}
                errorMessage={errors?.attachment?.message}
              />
            </Grid>

            <Grid size={{ xs: 12 }}>
              <CustomInput
                fullWidth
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
          </Grid>

          <Stack direction="row" gap={2} sx={{ mt: 3 }}>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={uploadMutation.isPending}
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
