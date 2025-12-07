import { SvgColor } from "@/Components/SvgColor";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createWorkCardRequestService } from "@/services/workCard";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TWorkCardRequest } from "../workCard.type";
import WorkCardRequestForm from "./WorkCardRequestForm";

type Props = {
  open: boolean;
  onClose: () => void;
  data?: TWorkCardRequest | null;
  isEdit?: boolean;
};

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

  type: yup.string().trim().required("نوع الطلب مطلوب"),
  description: yup
    .string()
    .trim()
    .max(255, "الوصف طويل جداً")
    .required("الوصف مطلوب"),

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
export default function CreateWorkCardRequestModal({ open, onClose }: Props) {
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
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createWorkCardRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-work-card"] });
        toast.success({
          title: "تم ارسال الطلب بنجاح",
          msg: "تم انشاء طلب بطاقة العمل جديد",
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
      title={"طلب بطاقة عمل جديدة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <WorkCardRequestForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
