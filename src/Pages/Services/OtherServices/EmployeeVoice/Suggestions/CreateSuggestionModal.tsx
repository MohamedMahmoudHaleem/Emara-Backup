import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material";
import { useEffect, useMemo } from "react";
import { Controller, FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import CustomInput from "@/Components/CustomInput";
import CustomModal from "@/Components/CustomModal";
import CustomSelect from "@/Components/CustomSelect";
import FileInput from "@/Components/FileInput/FileInput";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import {
    createSuggestionService,
    getSuggestionDetailsService,
    updateSuggestionService,
} from "@/services/employeeVoice/suggestions";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@utils/hooks/useSnackbar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { type IAttachment } from "@/types/attachment.type";
import {
    type CreateSuggestionFormValues,
    type SuggestionDetailsResponse,
} from "./suggestions.types";

const typeOptions = [
  { value: "technical_development", label: "تطوير تقني" },
  { value: "hr_development", label: "تطوير الموارد البشرية" },
  { value: "employee_services", label: "خدمات الموظفين" },
  { value: "work_environment", label: "بيئة العمل" },
  { value: "other", label: "أخرى" },
];

const schema: yup.ObjectSchema<CreateSuggestionFormValues> = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان المبادرة مطلوب"),
  type: yup.string().trim().required("نوع المبادرة مطلوب"),

  description: yup
    .string()
    .trim()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
  impact: yup
    .string()
    .trim()
    .max(1000, "الأثر طويل للغاية")
    .required("الأثر المتوقع مطلوب"),
  attachments: yup
    .array()
    .of(
      yup
        .mixed<File | IAttachment>()
        .defined()
        .test("file-size", "يجب ألا يتجاوز حجم الملف 2 ميجابايت", (value) => {
          if (!value || !(value instanceof File)) {
            return true;
          }
          return value.size <= 2 * 1024 * 1024;
        })
    )
    .nullable()
    .default([])
    .test(
      "attachments-length",
      "يجب إرفاق ملف واحد على الأقل",
      (value) => !value || value.length === 0 || value.length >= 1
    ),
  deletedAttachmentIds: yup.array().of(yup.number().defined()).default([]),
});

type Props = {
  open: boolean;
  onClose: () => void;
  mode?: "create" | "edit" | "view";
  suggestionId?: number | null;
  canEdit?: boolean;
  onSwitchToEdit?: () => void;
};

const defaultValues: CreateSuggestionFormValues = {
  title: "",
  type: "",
  description: "",
  impact: "",
  attachments: [],
  deletedAttachmentIds: [],
};

export default function CreateSuggestionModal({
  open,
  onClose,
  mode = "create",
  suggestionId,
  canEdit = false,
  onSwitchToEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = isViewMode;

  const methods = useForm<CreateSuggestionFormValues>({
    resolver: yupResolver(schema),
    defaultValues,
  });

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    setError,
    watch,
    formState: { errors },
  } = methods;

  const {
    data: suggestionDetailsResponse,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<SuggestionDetailsResponse>({
    queryKey: ["employee-voice-suggestion", suggestionId],
    queryFn: () => getSuggestionDetailsService({ id: suggestionId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(suggestionId),
  });

  const suggestion = suggestionDetailsResponse?.data;

  useEffect(() => {
    if (!open) {
      reset(defaultValues);
    }
  }, [open, reset]);

  useEffect(() => {
    if (!suggestion || (!isEditMode && !isViewMode)) {
      return;
    }

    reset({
      title: suggestion.title ?? "",
      type: suggestion.type?.value ?? "",
      description: suggestion.description ?? "",
      impact: suggestion.impact ?? "",
      attachments: suggestion.attachments ?? [],
      deletedAttachmentIds: [],
    });
  }, [suggestion, isEditMode, isViewMode, reset]);

  useEffect(() => {
    if (!isDetailsError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل بيانات المبادرة.",
    });
  }, [isDetailsError, toast]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formValues: CreateSuggestionFormValues) => {
      const formData = new FormData();

      const submitData = {
        ...formValues,
        attachments:
          formValues.attachments?.filter(
            (attachment): attachment is File => attachment instanceof File
          ) ?? [],
        deletedAttachmentIds: isEditMode
          ? formValues.deletedAttachmentIds ?? []
          : [],
      };

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      if (isEditMode) {
        return updateSuggestionService({
          id: suggestionId as number,
          payload: formData,
        });
      }

      return createSuggestionService({ payload: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200 || data?.success) {
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-suggestions"],
        });
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-counts"],
        });
        invalidateChartQueries(queryClient, "employee-voice-suggestions");
        toast.success({
          title: isEditMode ? "تم تحديث المبادرة" : "تم إرسال المبادرة بنجاح",
          msg: isEditMode
            ? "تم تحديث بيانات المبادرة بنجاح."
            : "تم تسجيل المبادرة وسيتم مراجعتها قريباً.",
        });
        reset(defaultValues);
        onClose();
      } else {
        toast.error({
          title: "حدث خطأ غير متوقع",
          msg: data?.message ?? "تعذر إرسال المبادرة. حاول مرة أخرى.",
        });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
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
      return "عرض المبادرة";
    }

    if (isEditMode) {
      return "تعديل المبادرة";
    }

    return "طلب مبادرة جديدة";
  }, [isEditMode, isViewMode]);

  const submitLabel = isEditMode ? "تعديل" : "إرسال";

  const underTitleContent =
    (isEditMode || isViewMode) && suggestion ? (
      <Stack spacing={1.5}>
        {suggestion.status?.label ? (
          <Chip
            label={suggestion.status?.label}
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
              {suggestion.id}
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Typography color="#6C737F" variant="body2">
              تاريخ الطلب :
            </Typography>
            <Typography color="#6C737F" variant="body2">
              {suggestion.created_at?.human ?? "--"}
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
      icon={<SvgColor width={24} src="/assets/images/icons/idea.svg" />}
    >
      <FormProvider {...methods}>
        <Box component="form" onSubmit={onSubmit}>
          {isDetailsLoading && (isEditMode || isViewMode) ? (
            <Loader sx={{ my: 4 }} />
          ) : (isEditMode || isViewMode) && !suggestion ? (
            <Typography sx={{ textAlign: "center", py: 4 }}>
              تعذر العثور على بيانات المبادرة.
            </Typography>
          ) : (
            <>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <CustomInput
                    fullWidth
                    label="عنوان المبادرة"
                    placeholder="أدخل عنوان المبادرة"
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
                        required
                        label="نوع المبادرة"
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
                        label="وصف المبادرة"
                        placeholder="أدخل وصف المبادرة"
                        required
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

                <Grid size={{ xs: 12 }}>
                  <Controller
                    name="impact"
                    control={control}
                    render={({ field }) => (
                      <CustomInput
                        fullWidth
                        required
                        label="الأثر المتوقع لهذا الاقتراح"
                        placeholder="أدخل الأثر المتوقع"
                        rows={4}
                        multiline
                        {...field}
                        helperText={errors?.impact?.message}
                        error={!!errors?.impact?.message}
                        disabled={isReadOnly}
                      />
                    )}
                  />
                </Grid>

                <Grid size={{ xs: 12 }}>
                  <FileInput
                    id="attachments"
                    control={control}
                    multiple
                    accept={ACCEPTED_FILE_TYPES}
                    errorMessage={errors?.attachments?.[0]?.message}
                    disabled={isReadOnly}
                    setDeletedFiles={
                      isEditMode
                        ? (id: number) =>
                            setValue("deletedAttachmentIds", [
                              ...(watch("deletedAttachmentIds") ?? []),
                              id,
                            ])
                        : undefined
                    }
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
                    إلغاء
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
