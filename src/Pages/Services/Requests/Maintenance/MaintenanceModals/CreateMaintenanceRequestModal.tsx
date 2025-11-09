import { createMaintenanceRequestService } from "@/services/maintenance";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import MaintenanceRequestForm from "./MaintenanceRequestForm";

const schema = yup.object({
  employee_name: yup
    .string()
    .max(255, "اسم الموظف طويل جداً")
    .required("اسم الموظف مطلوب"),

  employee_number: yup
    .string()
    .max(255, "رقم الموظف طويل جداً")
    .required("رقم الموظف مطلوب"),

  job_title: yup
    .string()
    .max(255, "المسمى الوظيفي طويل جداً")
    .required("المسمى الوظيفي مطلوب"),

  hired_at: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "تنسيق التاريخ يجب أن يكون YYYY-MM-DD")
    .required("تاريخ التعيين مطلوب"),

  location: yup
    .string()
    .max(255, "العنوان طويل جداً")
    .required("العنوان مطلوب"),

  phone: yup
    .string()
    .max(255, "رقم الهاتف طويل جداً")
    .required("رقم الهاتف مطلوب"),

  type: yup
    .string()
    .required("نوع الصيانة مطلوب")
    .oneOf(
      [
        "personal_device",
        "earphones",
        "system_update",
        "air_conditioner",
        "windows_and_doors",
        "other",
      ],
      "invalid_type"
    ),

  level: yup
    .string()
    .required("مستوى الأهمية مطلوب")
    .oneOf(["urgent", "normal"], "invalid_level"),

  description: yup.string().required("الوصف مطلوب"),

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
    )

    .required("يجب إرفاق ملف واحد على الأقل"),
});

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateMaintenanceRequestModal({
  open,
  onClose,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset } = methods;

  const onSubmit = handleSubmit((data) => {
    addMaintenanceRequest.mutate(data);
  });

  const addMaintenanceRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createMaintenanceRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-maintenance"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء طلب صيانة جديد.",
        });
        reset();
        onClose();
      } else {
        toast.error(data?.message);
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={"طلب صيانة جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <MaintenanceRequestForm onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
