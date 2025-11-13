import { useEffect, useMemo } from "react";
import { Box, Button, Chip, Grid, Stack, Typography } from "@mui/material";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import CustomModal from "@/Components/CustomModal";
import CustomInput from "@/Components/CustomInput";
import CustomSelect from "@/Components/CustomSelect";
import FileInput from "@/Components/FileInput/FileInput";
import Loader from "@/Components/Loader";
import { SvgColor } from "@/Components/SvgColor";
import {
  createEmployeeVoiceComplaintService,
  getEmployeeVoiceComplaintDetailsService,
  updateEmployeeVoiceComplaintService,
} from "@/services/employeeVoice";
import useToaster from "@/utils/hooks/useSnackbar";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  type ComplaintDetailsResponse,
  type CreateComplaintFormValues,
} from "./complain.types";
import { type IAttachment } from "@/types/attachment.type";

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
    .max(255, "العنوان طويل للغاية")
    .required("عنوان الشكوى مطلوب"),
  type: yup
    .string()
    .oneOf(
      typeOptions.map((option) => option.value),
      "نوع الشكوى غير صالح"
    )
    .required("نوع الشكوى مطلوب"),
  priority: yup
    .string()
    .oneOf(
      priorityOptions.map((option) => option.value),
      "مستوى الأهمية غير صالح"
    )
    .required("مستوى الأهمية مطلوب"),
  description: yup
    .string()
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
    watch,
    formState: { errors },
  } = methods;

  const {
    data: complaintDetailsResponse,
    isLoading: isDetailsLoading,
    isError: isDetailsError,
  } = useQuery<ComplaintDetailsResponse>({
    queryKey: ["employee-voice-complaint", complaintId],
    queryFn: () =>
      getEmployeeVoiceComplaintDetailsService({ id: complaintId as number }),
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
      title: "حدث خطأ ما",
      msg: "تعذر تحميل بيانات الشكوى.",
    });
  }, [isDetailsError, toast]);

  const complaintMutation = useMutation({
    mutationFn: async (formValues: CreateComplaintFormValues) => {
      if (isReadOnly) {
        return null;
      }

      const formData = new FormData();

      appendFormData(formData, "title", formValues.title);
      appendFormData(formData, "type", formValues.type);
      appendFormData(formData, "priority", formValues.priority);
      appendFormData(formData, "description", formValues.description);

      const newFiles =
        formValues.attachments?.filter(
          (attachment) => attachment instanceof File
        ) ?? [];

      newFiles.forEach((file, index) => {
        formData.append(`attachments[${index}]`, file);
      });

      if (isEditMode) {
        formValues.deletedAttachmentIds?.forEach((id, index) => {
          formData.append(`deleted_attachment_ids[${index}]`, String(id));
        });

        return await updateEmployeeVoiceComplaintService({
          id: complaintId as number,
          payload: formData,
        });
      }

      return await createEmployeeVoiceComplaintService({ payload: formData });
    },
    onSuccess: (response) => {
      if (!response) {
        onClose();
        return;
      }

      if (response?.code === 200 || response?.success) {
        queryClient.invalidateQueries({
          queryKey: ["employee-voice-complaints"],
        });
        toast.success({
          title: isEditMode ? "تم تحديث الشكوى" : "تم إرسال الشكوى بنجاح",
          msg: isEditMode
            ? "تم تحديث بيانات الشكوى بنجاح."
            : "تم تسجيل الشكوى وسيتم مراجعتها قريباً.",
        });
        reset(defaultValues);
        onClose();
        return;
      }

      toast.error({
        title: "حدث خطأ ما",
        msg: response?.message ?? "تعذر إرسال الشكوى. حاول مرة أخرى.",
      });
    },
    onError: () => {
      toast.error({
        title: "حدث خطأ ما",
        msg: "تعذر إرسال الشكوى. حاول مرة أخرى.",
      });
    },
  });

  const onSubmit = handleSubmit((formValues) => {
    if (isReadOnly) {
      onClose();
      return;
    }

    complaintMutation.mutate(formValues);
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
      <Stack spacing={0.5}>
        <Stack direction="row" gap={1} alignItems="center">
          <Typography color="#6C737F">رقم الطلب: {complaint.id}</Typography>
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
              }}
            />
          ) : null}
        </Stack>
        <Typography color="#6C737F">
          تاريخ الطلب: {complaint.created_at?.human ?? "--"}
        </Typography>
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
                    label="المرفقات"
                    control={control}
                    multiple
                    accept={{
                      "application/pdf": [".pdf"],
                      "image/*": [".png", ".jpg", ".jpeg"],
                    }}
                    errorMessage={errors?.attachments?.message}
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
                    disabled={complaintMutation.isPending}
                  >
                    {submitLabel}
                  </Button>
                  <Button
                    type="button"
                    variant="outlined"
                    fullWidth
                    onClick={onClose}
                    disabled={complaintMutation.isPending}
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
