import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { editDeputyGovernorMeetingRequestService } from "@/services/deputyGovernorMeetings";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { parseTimeStringToDate } from "@/utils/helpers/parseTimeStringToDate";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TDeputyGovernorMeetingRequest } from "../../deputyGovernorMeetings.type";
import DeputyGovernorMeetingRequestForm from "../DeputyGovernorMeetingRequestForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  employee_name: yup
    .string()
    .trim()
    .max(255, "اسم الموظف طويل جداً")
    .optional(),

  employee_number: yup
    .string()
    .trim()
    .max(255, "رقم الموظف طويل جداً")
    .optional(),

  job_title: yup
    .string()
    .trim()
    .max(255, "المسمى الوظيفي طويل جداً")
    .optional(),

  hired_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
    .optional(),

  location: yup.string().trim().max(255, "العنوان طويل جداً").optional(),

  phone: yup.string().trim().max(255, "رقم الهاتف طويل جداً").optional(),

  interview_started_at: yup.date().typeError("التاريخ غير صالح").optional(),

  interview_ended_at: yup.date().typeError("التاريخ غير صالح").optional(),

  interview_topic: yup
    .string()
    .trim()
    .max(255, "موضوع المقابلة طويل جداً")
    .optional(),

  interview_reason: yup
    .string()
    .trim()
    .max(255, "سبب المقابلة طويل جداً")
    .optional(),

  attachments: yup
    .array(
      yup
        .mixed()
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value || value?.id) return true;
            return value && value.size <= 2 * 1024 * 1024;
          },
        )
        .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
          if (!value || value?.id) return true;
          return value && SUPPORTED_FORMATS.includes(value.type);
        }),
    )
    .optional(),

  deleted_attachment_ids: yup.array(yup.number()).optional(),
});

interface Props {
  request: TDeputyGovernorMeetingRequest;
  editing?: boolean;
  onClose: () => void;
  openEditMode: () => void;
}

export default function EditDeputyMeetingsForm({
  request,
  editing,
  onClose,
  openEditMode,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      employee_name: request?.employee_name || "",
      employee_number: request?.employee_number || "",
      job_title: request?.job_title || "",
      location: request?.location || "",
      phone: request?.phone || "",
      interview_topic: request?.interview_topic || "",
      interview_reason: request?.interview_reason || "",
      hired_at: request?.hired_at?.string
        ? new Date(request.hired_at.string)
        : undefined,
      interview_started_at: request?.interview_started_at?.time
        ? parseTimeStringToDate(request.interview_started_at.time)
        : undefined,
      interview_ended_at: request?.interview_ended_at?.time
        ? parseTimeStringToDate(request.interview_ended_at.time)
        : undefined,
      attachments: request?.attachments || undefined,
      deleted_attachment_ids: [],
    },
    disabled: !isEditing,
  });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editDeputyGovernorMeetingRequestService({
        sendData: formData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-deputyGovernorMeetings-request"],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-deputyGovernorMeetings-request", request?.id],
        });
        toast.success({
          title: "تم التعديل بنجاح",
          msg: "تم تعديل الطلب بنجاح",
        });
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <DeputyGovernorMeetingRequestForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? {
                btnClick: () => {
                  setIsEditing(true);
                  openEditMode();
                },
                btnText: "تعديل",
              }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
