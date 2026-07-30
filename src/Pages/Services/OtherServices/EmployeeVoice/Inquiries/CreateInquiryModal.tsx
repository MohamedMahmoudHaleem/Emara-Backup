import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material";
import { useEffect, useMemo } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import CustomInput from "@/Components/CustomInput";
import CustomModal from "@/Components/CustomModal";
import CustomSelect from "@/Components/CustomSelect";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import {
  createInquiryService,
  getInquiryDetailsService,
  updateInquiryService,
} from "@/services/employeeVoice/inquiries";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@utils/hooks/useSnackbar";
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
    .trim()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الاستفسار مطلوب"),
  type: yup.string().trim().required("نوع الاستفسار مطلوب"),
  description: yup
    .string()
    .trim()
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
    setError,
    formState: { errors },
  } = methods;

  const {
    data: inquiryDetailsResponse,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<InquiryDetailsResponse>({
    queryKey: ["employee-voice-inquiry", inquiryId],
    queryFn: () => getInquiryDetailsService({ id: inquiryId as number }),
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
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل بيانات الاستفسار.",
    });
  }, [isDetailsError, toast]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formValues: CreateInquiryFormValues) => {
      const payload = {
        title: formValues.title.trim(),
        type: formValues.type,
        description: formValues.description,
      };

      if (isEditMode) {
        return updateInquiryService({
          id: inquiryId as number,
          payload,
        });
      }

      return createInquiryService({ payload });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200 || data?.success) {
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-inquiries"],
        });
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-counts"],
        });
        invalidateChartQueries(queryClient, "employee-voice-inquiries");
        toast.success({
          title: isEditMode ? "تم تحديث الاستفسار" : "تم إرسال الاستفسار بنجاح",
          msg: isEditMode
            ? "تم تحديث بيانات الاستفسار بنجاح."
            : "تم تسجيل الاستفسار وسيتم مراجعته قريباً.",
        });
        reset(defaultValues);
        onClose();
      } else {
        toast.error({
          title: "حدث خطأ غير متوقع",
          msg: data?.message ?? "تعذر إرسال الاستفسار. حاول مرة أخرى.",
        });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({
        title: "حدث خطأ غير متوقع",
        msg: "تعذر إرسال الاستفسار. حاول مرة أخرى.",
      });
    },
  });

  const onSubmit = handleSubmit((formValues) => {
    if (isReadOnly) {
      onClose();
      return;
    }

    mutate(formValues);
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
      <Stack spacing={1.5}>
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
              width: "fit-content",
            }}
          />
        ) : null}
        <Stack spacing={0.5}>
          <Stack direction="row" gap={1} alignItems="center">
            <Typography color="#6C737F" variant="body2">
              رقم الطلب :
            </Typography>
            <Typography color="#6C737F" variant="body2">
              {inquiry.id}
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Typography color="#6C737F" variant="body2">
              تاريخ الطلب :
            </Typography>
            <Typography color="#6C737F" variant="body2">
              {inquiry.created_at?.human ?? "--"}
            </Typography>
          </Stack>
        </Stack>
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
                        required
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
                        required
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
                    loading={isPending}
                  >
                    {submitLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={onClose}
                    disabled={isPending}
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
