import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createMaintenanceRequestService } from "@/services/maintenance";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { invalidateChartQueries } from "@utils/helpers/invalidateChartQueries";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import MaintenanceRequestForm from "./MaintenanceRequestForm";

const schema = yup.object({
  type: yup.string().trim().required("نوع الصيانة مطلوب"),
  level: yup.string().trim().required("مستوى الأهمية مطلوب"),
  description: yup.string().trim().required("الوصف مطلوب"),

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
          },
        )
        .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
          if (!value) return true;
          return value && SUPPORTED_FORMATS.includes(value.type);
        }),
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

      return createMaintenanceRequestService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-maintenance"] });
        invalidateChartQueries(queryClient, "maintenance");
        toast.success({
          title: "تم الإرسال بنجاح!",
          msg: "تم إرسال الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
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
      title={"طلب صيانة جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <MaintenanceRequestForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
