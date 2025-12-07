import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createDeputyGovernorMeetingRequestService } from "@/services/deputyGovernorMeetings";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import DeputyGovernorMeetingRequestForm from "./DeputyGovernorMeetingRequestForm";

const schema = yup.object({
  employee_name: yup
    .string()
    .trim()
    .max(255, "اسم الموظف طويل جداً")
    .required("اسم الموظف مطلوب"),

  employee_number: yup
    .string()
    .trim()
    .max(255, "رقم الموظف طويل جداً")
    .required("رقم الموظف مطلوب"),

  job_title: yup
    .string()
    .trim()
    .max(255, "المسمى الوظيفي طويل جداً")
    .required("المسمى الوظيفي مطلوب"),

  hired_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .required("تاريخ التعيين مطلوب"),
  location: yup
    .string()
    .trim()
    .max(255, "العنوان طويل جداً")
    .required("العنوان مطلوب"),

  phone: yup
    .string()
    .trim()
    .max(255, "رقم الهاتف طويل جداً")
    .required("رقم الهاتف مطلوب"),
  interview_started_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .required("وقت بداية المقابلة مطلوب"),
  interview_ended_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
    .required("وقت انتهاء المقابلة مطلوب"),
  interview_topic: yup
    .string()
    .trim()
    .max(255, "موضوع المقابلة طويل جداً")
    .required("موضوع المقابلة مطلوب"),

  interview_reason: yup
    .string()
    .trim()
    .max(255, "سبب المقابلة طويل جداً")
    .required("سبب المقابلة مطلوب"),
  attachments: yup
    .array(
      yup
        .mixed()
        .required("الملف مطلوب")
        .test(
          "file_size_must_be_less_than_2MB",
          "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
          (value: any) => {
            if (!value) return true;
            return value && value.size <= 2 * 1024 * 1024;
          }
        )
        .test(
          "file_format",
          "صيغة الملف غير مدعومة",
          (value: any) => {
            if (!value) return true;
            return value && SUPPORTED_FORMATS.includes(value.type);
          }
        )
    )

    .required("يجب إرفاق ملف واحد على الأقل"),
});
type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateDeputyGovernmentMeetingRequestModal({
  open,
  onClose,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createDeputyGovernorMeetingRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-deputyGovernorMeetings-request"],
        });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء طلب موعد جديد.",
        });
        reset();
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
    <CustomModal
      open={open}
      onClose={onClose}
      title={"طلب موعد مقابلة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DeputyGovernorMeetingRequestForm
            isLoading={isPending}
            onClose={onClose}
          />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
