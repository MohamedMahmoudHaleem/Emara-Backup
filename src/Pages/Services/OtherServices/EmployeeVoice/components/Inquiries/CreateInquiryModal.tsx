import { useEffect, useMemo } from "react";
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import CustomModal from "@/Components/CustomModal";
import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import {
  createEmployeeVoiceInquiryService,
  getEmployeeVoiceInquiryDetailsService,
  updateEmployeeVoiceInquiryService,
} from "@/services/employeeVoice";
import useToaster from "@/utils/hooks/useSnackbar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type CreateInquiryFormValues,
  type InquiryDetailsResponse,
} from "./inquiries.types";

const typeOptions = [
  { value: "finance", label: "الشؤون المالية" },
  { value: "employee_affairs", label: "شؤون الموظفين" },
  { value: "vacations", label: "الإجازات" },
  { value: "training_and_development", label: "التدريب والتطوير" },
  { value: "technical_support", label: "الدعم الفني" },
  { value: "other", label: "أخرى" },
];

const schema: yup.ObjectSchema<CreateInquiryFormValues> = yup.object({
  title: yup
    .string()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الاستفسار مطلوب"),
  type: yup
    .string()
    .oneOf(
      typeOptions.map((option) => option.value),
      "نوع الاستفسار غير صالح"
    )
    .required("نوع الاستفسار مطلوب"),
  description: yup
    .string()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
});

type Props = {
  open: boolean;
  onClose: () => void;
  mode?: "create" | "edit" | "view";
  inquiryId?: number | null;
  canEdit?: boolean;
  onSwitchToEdit?: () => void;
};

const defaultValues: CreateInquiryFormValues = {
  title: "",
  type: "",
  description: "",
};

export default function CreateInquiryModal({
  open,
  onClose,
  mode = "create",
  inquiryId,
  canEdit = false,
  onSwitchToEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = isViewMode;

  const methods = useForm<CreateInquiryFormValues>({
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

  const {
    data: inquiryDetailsResponse,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<InquiryDetailsResponse>({
    queryKey: ["employee-voice-inquiry", inquiryId],
    queryFn: () =>
      getEmployeeVoiceInquiryDetailsService({ id: inquiryId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(inquiryId),
  });

  const inquiry = inquiryDetailsResponse?.data;

  useEffect(() => {
    if (!open) {
      reset(defaultValues);
    }
  }, [open, reset]);

  useEffect(() => {
    if (!inquiry || (!isEditMode && !isViewMode)) {
      return;
    }

    reset({
      title: inquiry.title ?? "",
      type: inquiry.type?.value ?? "",
      description: inquiry.description ?? "",
    });
  }, [inquiry, isEditMode, isViewMode, reset]);

  useEffect(() => {
    if (!isDetailsError) {
      return;
    }

    toast.error({
      title: "حدث خطأ ما",
      msg: "تعذر تحميل بيانات الاستفسار.",
    });
  }, [isDetailsError, toast]);

  const inquiryMutation = useMutation({
    mutationFn: async (formValues: CreateInquiryFormValues) => {
      if (isReadOnly) {
        return null;
      }

      const payload = {
        title: formValues.title.trim(),
        type: formValues.type,
        description: formValues.description,
      };

      if (isEditMode) {
        return await updateEmployeeVoiceInquiryService({
          id: inquiryId as number,
          payload,
        });
      }

      return await createEmployeeVoiceInquiryService({ payload });
    },
    onSuccess: (response) => {
      if (!response) {
        onClose();
        return;
      }

      if (response?.code === 200 || response?.success) {
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-inquiries"],
        });
        toast.success({
          title: isEditMode ? "تم تحديث الاستفسار" : "تم إرسال الاستفسار بنجاح",
          msg: isEditMode
            ? "تم تحديث بيانات الاستفسار بنجاح."
            : "تم تسجيل الاستفسار وسيتم مراجعته قريباً.",
        });
        reset(defaultValues);
        onClose();
        return;
      }

      toast.error({
        title: "حدث خطأ ما",
        msg: response?.message ?? "تعذر إرسال الاستفسار. حاول مرة أخرى.",
      });
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ ما",
        msg: "تعذر إرسال الاستفسار. حاول مرة أخرى.",
      });
    },
  });

  const onSubmit = handleSubmit((formValues) => {
    if (isReadOnly) {
      onClose();
      return;
    }

    inquiryMutation.mutate(formValues);
  });

  const modalTitle = useMemo(() => {
    if (isViewMode) {
      return "عرض الاستفسار";
    }

    if (isEditMode) {
      return "تعديل الاستفسار";
    }

    return "طلب استفسار جديد";
  }, [isEditMode, isViewMode]);

  const submitLabel = isEditMode ? "تعديل" : "إرسال";

  const underTitleContent =
    (isEditMode || isViewMode) && inquiry ? (
      <Stack spacing={0.5}>
        <Stack direction="row" gap={1} alignItems="center">
          <Typography color="#6C737F">رقم الطلب: {inquiry.id}</Typography>
          {inquiry.status?.label ? (
            <Chip
              label={inquiry.status?.label}
              size="small"
              sx={{
                bgcolor: "#FFF4E5",
                color: "#F79009",
                fontSize: "12px",
                height: "24px",
                fontWeight: 600,
              }}
            />
          ) : null}
        </Stack>
        <Typography color="#6C737F">
          تاريخ الطلب: {inquiry.created_at?.human ?? "--"}
        </Typography>
      </Stack>
    ) : null;

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={modalTitle}
      underTitleContent={underTitleContent}
      icon={<SvgColor width={24} src="/assets/images/icons/question.svg" />}
    >
      <FormProvider {...methods}>
        <Box component="form" onSubmit={onSubmit}>
          {isDetailsLoading && (isEditMode || isViewMode) ? (
            <Loader sx={{ my: 4 }} />
          ) : (isEditMode || isViewMode) && !inquiry ? (
            <Typography sx={{ textAlign: "center", py: 4 }}>
              تعذر العثور على بيانات الاستفسار.
            </Typography>
          ) : (
            <>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <CustomInput
                    fullWidth
                    label="عنوان الاستفسار"
                    placeholder="أدخل عنوان الاستفسار"
                    {...register("title")}
                    helperText={errors?.title?.message}
                    error={!!errors?.title?.message}
                    disabled={isReadOnly}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <Controller
                    name="type"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        label="نوع الاستفسار"
                        options={typeOptions}
                        value={field.value}
                        onChange={(value) => field.onChange(value)}
                        error={!!errors?.type?.message}
                        helperText={errors?.type?.message}
                        isDisabled={isReadOnly}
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
                        label="وصف الاستفسار"
                        placeholder="أدخل وصف الاستفسار"
                        rows={4}
                        multiline
                        {...field}
                        helperText={errors?.description?.message}
                        error={!!errors?.description?.message}
                        disabled={isReadOnly}
                      />
                    )}
                  />
                </Grid>
              </Grid>

              {isReadOnly ? (
                <Stack direction="row" gap={2} sx={{ mt: 3 }}>
                  {canEdit && onSwitchToEdit ? (
                    <Button
                      type="button"
                      variant="contained"
                      fullWidth
                      onClick={(event) => {
                        event.preventDefault();
                        onSwitchToEdit();
                      }}
                    >
                      تعديل
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={onClose}
                  >
                    إغلاق
                  </Button>
                </Stack>
              ) : (
                <Stack direction="row" gap={2} sx={{ mt: 3 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={inquiryMutation.isPending}
                  >
                    {submitLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={onClose}
                    disabled={inquiryMutation.isPending}
                  >
                    إغلاق
                  </Button>
                </Stack>
              )}
            </>
          )}
        </Box>
      </FormProvider>
    </CustomModal>
  );
}
