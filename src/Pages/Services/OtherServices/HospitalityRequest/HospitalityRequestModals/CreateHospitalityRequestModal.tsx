import { SvgColor } from "@/Components/SvgColor";
import { createHospitalityRequestService } from "@/services/hospitalityRequest";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import { THospitalityRequest } from "../hospitalityRequest.type";
import HospitalityRequestForm from "./HospitalityRequestForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

type Props = {
  open: boolean;
  onClose: () => void;
  data?: THospitalityRequest | null;
  isEdit?: boolean;
};

const schema = yup.object({
  reserved_at: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .required("تاريخ الضيافة مطلوب"),
      time: yup
        .date()
        .typeError("التاريخ غير صالح")
        .required("وقت الضيافة مطلوب"),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (reserved_at: { time: Date; date: Date }) {
        const date = reserved_at?.date;
        const time = reserved_at?.time;

        if (!date || !time) return true;
        if (!isToday(date)) return true;

        const selected = new Date(date);
        selected.setHours(
          time.getHours(),
          time.getMinutes(),
          time.getSeconds(),
          0,
        );

        return selected >= new Date();
      },
    ),
  number_of_people: yup
    .number()
    .typeError("عدد الأشخاص يجب أن يكون رقماً")
    .integer("عدد الأشخاص يجب أن يكون رقم صحيح")
    .min(1, "يجب أن يكون عدد الأشخاص على الأقل 1")
    .required("عدد الأشخاص مطلوب"),

  reason_for_hospitality: yup
    .string()
    .trim()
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
  const { handleSubmit, reset, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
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
        invalidateChartQueries(queryClient, "hospitality-request");
        reset();
        toast.success({
          title: "تم الإرسال بنجاح!",
          msg: "تم إرسال الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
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
    <CustomModal
      open={open}
      onClose={onClose}
      title={"طلب ضيافة جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <HospitalityRequestForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
