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
  createComplaintService,
  getComplaintDetailsService,
  updateComplaintService,
} from "@/services/employeeVoice/complaints";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@utils/hooks/useSnackbar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { ACCEPTED_FILE_TYPES } from "@/constants/fileFormats";
import { type IAttachment } from "@/types/attachment.type";
import {
  type ComplaintDetailsResponse,
  type CreateComplaintFormValues,
} from "./complain.types";

const typeOptions = [
  { value: "human_resources", label: "الموارد البشرية" },
  { value: "information_technology", label: "تقنية المعلومات" },
  { value: "finance", label: "المالية" },
  { value: "administrative_services", label: "الخدمات الإدارية" },
  { value: "other", label: "أخرى" },
];

const priorityOptions = [
  { value: "urgent", label: "عاجل" },
  { value: "normal", label: "عادي" },
];

const schema: yup.ObjectSchema<CreateComplaintFormValues> = yup.object({
  title: yup
    .string()
    .trim()
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الشكوى مطلوب"),
  type: yup
    .string()
    .trim()

    .required("نوع الشكوى مطلوب"),
  priority: yup
    .string()
    .trim()

    .required("مستوى الأهمية مطلوب"),
  description: yup
    .string()
    .trim()
    .max(1000, "الوصف طويل للغاية")
    .required("الوصف مطلوب"),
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
  complaintId?: number | null;
  canEdit?: boolean;
  onSwitchToEdit?: () => void;
};

const defaultValues: CreateComplaintFormValues = {
  title: "",
  type: "",
  priority: "",
  description: "",
  attachments: [],
  deletedAttachmentIds: [],
};

export default function ComplaintModal({
  open,
  onClose,
  mode = "create",
  complaintId,
  canEdit = false,
  onSwitchToEdit,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const isEditMode = mode === "edit";
  const isViewMode = mode === "view";
  const isReadOnly = isViewMode;

  const methods = useForm<CreateComplaintFormValues>({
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
    data: complaintDetailsResponse,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<ComplaintDetailsResponse>({
    queryKey: ["employee-voice-complaint", complaintId],
    queryFn: () => getComplaintDetailsService({ id: complaintId as number }),
    enabled: (isEditMode || isViewMode) && Boolean(complaintId),
  });

  const complaint = complaintDetailsResponse?.data;

  useEffect(() => {
    if (!open) {
      reset(defaultValues);
    }
  }, [open, reset]);

  useEffect(() => {
    if (!complaint || (!isEditMode && !isViewMode)) {
      return;
    }

    reset({
      title: complaint.title ?? "",
      type: complaint.type?.value ?? "",
      priority: complaint.priority?.value ?? "",
      description: complaint.description ?? "",
      attachments: complaint.attachments ?? [],
      deletedAttachmentIds: [],
    });
  }, [complaint, isEditMode, isViewMode, reset]);

  useEffect(() => {
    if (!isDetailsError) {
      return;
    }

    toast.error({
      title: "حدث خطأ غير متوقع",
      msg: "تعذر تحميل بيانات الشكوى.",
    });
  }, [isDetailsError, toast]);

  const { mutate, isPending } = useMutation({
    mutationFn: (formValues: CreateComplaintFormValues) => {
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
        return updateComplaintService({
          id: complaintId as number,
          payload: formData,
        });
      }

      return createComplaintService({ payload: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200 || data?.success) {
        if (isEditMode) {
          queryClient.invalidateQueries({
            queryKey: ["employee-voice-complaint", complaintId],
          });
        } else {
          queryClient.invalidateQueries({
            queryKey: ["employee-voice-counts"],
          });
        }
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-complaints"],
        });
        invalidateChartQueries(queryClient, "employee-voice-complaints");
        toast.success({
          title: isEditMode ? "تم تحديث الشكوى" : "تم إرسال الشكوى بنجاح",
          msg: isEditMode
            ? "تم تحديث بيانات الشكوى بنجاح."
            : "تم تسجيل الشكوى وسيتم مراجعتها قريباً.",
        });
        reset(defaultValues);
        onClose();
      } else {
        toast.error({
          title: "حدث خطأ غير متوقع",
          msg: data?.message ?? "تعذر إرسال الشكوى. حاول مرة أخرى.",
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
      return "عرض الشكوى";
    }

    if (isEditMode) {
      return "تعديل الشكوى";
    }

    return "طلب شكوى جديد";
  }, [isEditMode, isViewMode]);

  const submitLabel = isEditMode ? "تعديل" : "إرسال";

  const underTitleContent =
    (isEditMode || isViewMode) && complaint ? (
      <Stack spacing={1.5}>
        {complaint.status?.label ? (
          <Chip
            label={complaint.status?.label}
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
              {complaint.id}
            </Typography>
          </Stack>
          <Stack direction="row" gap={1} alignItems="center">
            <Typography color="#6C737F" variant="body2">
              تاريخ الطلب :
            </Typography>
            <Typography color="#6C737F" variant="body2">
              {complaint.created_at?.human ?? "--"}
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
      icon={<SvgColor width={24} src="/assets/images/icons/complain.svg" />}
    >
      <FormProvider {...methods}>
        <Box component="form" onSubmit={onSubmit}>
          {isDetailsLoading && (isEditMode || isViewMode) ? (
            <Loader sx={{ my: 4 }} />
          ) : (isEditMode || isViewMode) && !complaint ? (
            <Typography sx={{ textAlign: "center", py: 4 }}>
              تعذر العثور على بيانات الشكوى.
            </Typography>
          ) : (
            <>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12 }}>
                  <CustomInput
                    fullWidth
                    label="عنوان الشكوى"
                    placeholder="أدخل عنوان الشكوى"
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
                        label="نوع الشكوى"
                        options={typeOptions}
                        value={field.value}
                        required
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
                    name="priority"
                    control={control}
                    render={({ field }) => (
                      <CustomSelect
                        label="مستوى الأهمية"
                        options={priorityOptions}
                        required
                        value={field.value}
                        onChange={(value) => field.onChange(value)}
                        error={!!errors?.priority?.message}
                        helperText={errors?.priority?.message}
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
                        label="وصف الشكوى"
                        placeholder="أدخل وصف الشكوى"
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
                      onClick={(e) => {
                        e.preventDefault();
                        onSwitchToEdit();
                      }}
                    >
                      تعديل
                    </Button>
                  ) : null}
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
