import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createArchiveService } from "@/services/archives";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import ArchiveRequestForm from "./ArchiveRequestForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  file_name: yup
    .string()
    .trim()
    .max(255, "اسم الملف طويل جداً")
    .required("اسم الملف مطلوب"),

  type: yup.string().trim().required("نوع الأرشفة مطلوب"),
  status: yup.string().trim().required("حالة الملف مطلوبة"),
  archived_at: yup
    .date()
    .typeError("التاريخ غير صالح")
    .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
    .required("تاريخ الأرشفة مطلوب"),

  description: yup.string().trim().max(1000, "الوصف طويل جداً").optional(),

  attachment: yup
    .mixed()
    .required("المرفق مطلوب")
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value) return true;
        return value && value.size <= 2 * 1024 * 1024;
      },
    )
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (!value) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    }),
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

      return createArchiveService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-archives"] });
        invalidateChartQueries(queryClient, "archives");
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
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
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
          <ArchiveRequestForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
