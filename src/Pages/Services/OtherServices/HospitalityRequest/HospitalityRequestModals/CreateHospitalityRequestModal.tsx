import { SvgColor } from "@/Components/SvgColor";
import { createHospitalityRequestService } from "@/services/HospitalityRequest";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { ar } from "date-fns/locale";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { THospitalityRequest } from "../HospitalityRequest.type";
import HospitalityRequestForm from "./HospitalityRequestForm";

type Props = {
  open: boolean;
  onClose: () => void;
  data?: THospitalityRequest | null;
  isEdit?: boolean;
};

const schema = yup.object({
  hospitality_date: yup
    .string()
    .matches(/^\d{4}-\d{2}-\d{2}$/, "تنسيق التاريخ يجب أن يكون YYYY-MM-DD")
    .required("تاريخ الضيافة مطلوب"),

  hospitality_time: yup
    .string()
    .matches(
      /^(1[0-2]|[1-9]):[0-5][0-9](AM|PM)$/i,
      "تنسيق الوقت يجب أن يكون h:mmAM/PM مثل 2:30PM أو 9:00AM"
    )
    .required("وقت الضيافة مطلوب"),

  number_of_people: yup
    .number()
    .typeError("عدد الأشخاص يجب أن يكون رقماً")
    .integer("عدد الأشخاص يجب أن يكون رقم صحيح")
    .min(1, "يجب أن يكون عدد الأشخاص على الأقل 1")
    .required("عدد الأشخاص مطلوب"),

  reason_for_hospitality: yup
    .string()
    .max(255, "سبب الضيافة طويل جداً")
    .required("سبب الضيافة مطلوب"),
});
export default function CreateHospitalityRequestModal({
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
    addHospitalityRequest.mutate(data);
    reset();
  });

  const addHospitalityRequest = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createHospitalityRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-hospitality-request"],
        });
        toast.success({
          title: "تم ارسال الطلب بنجاح",
          msg: "تم انشاء طلب ضيافة جديد ",
        });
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
      title={"طلب ضيافة جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
            <HospitalityRequestForm onClose={onClose} />
          </LocalizationProvider>
        </form>
      </FormProvider>
    </CustomModal>
  );
}
