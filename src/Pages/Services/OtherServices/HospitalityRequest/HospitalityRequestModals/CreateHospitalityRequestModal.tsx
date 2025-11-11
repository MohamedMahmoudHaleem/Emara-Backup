import { SvgColor } from "@/Components/SvgColor";
import { createHospitalityRequestService } from "@/services/HospitalityRequest";
import { formatTimeString } from "@/services/TimeFormating/formatTimeString";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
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
  reserved_at: yup.object({
    date: yup.date().required("تاريخ الضيافة مطلوب"),
    time: yup.date().required("وقت الضيافة مطلوب"),
  }),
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
    console.log("✌️ ~ CreateHospitalityRequestModal ~ data:", data);
    const formattedData = {
      ...data,
      reserved_at: {
        ...data.reserved_at,
        time: formatTimeString(data?.reserved_at?.time),
      },
    };
    addHospitalityRequest.mutate(formattedData);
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
        reset();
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
          <HospitalityRequestForm onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
