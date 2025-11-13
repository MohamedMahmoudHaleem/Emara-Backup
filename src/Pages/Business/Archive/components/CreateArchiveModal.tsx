import { createArchiveService } from "@/services/archives";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import ArchiveRequestForm from "./ArchiveRequestForm";

const schema = yup.object({
  file_name: yup
    .string()
    .max(255, "اسم الملف طويل جداً")
    .required("اسم الملف مطلوب"),

  type: yup
    .string()
    .required("نوع الأرشفة مطلوب")
    .oneOf(
      [
        "annual_reports",
        "policies",
        "financial",
        "contracts",
        "administrative_decisions",
        "other",
      ],
      "نوع الأرشفة غير صالح"
    ),

  status: yup
    .string()
    .required("حالة الملف مطلوبة")
    .oneOf(["archived", "unarchived"], "حالة الملف غير صالحة"),

  archived_at: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "تنسيق التاريخ يجب أن يكون YYYY-MM-DD")
    .required("التاريخ مطلوب"),

  description: yup
    .string()
    .max(1000, "الوصف طويل جداً")
    .required("الوصف مطلوب"),

  attachment: yup
    .mixed()
    .required("المرفق مطلوب")
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value) return true;
        return value && value.size <= 2 * 1024 * 1024;
      }
    ),
});

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateArchiveModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset } = methods;

  const onSubmit = handleSubmit((data) => {
    addArchiveRequest.mutate(data);
  });

  const addArchiveRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createArchiveService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-archives"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء ملف جديد في الأرشيف.",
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
      title={"أرشفة ملف جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <ArchiveRequestForm onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
