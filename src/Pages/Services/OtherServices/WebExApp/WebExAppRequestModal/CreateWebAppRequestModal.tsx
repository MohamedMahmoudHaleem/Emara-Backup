import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { createWebExRequestService } from "@/services/webEx";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import WebExAppRequestForm from "./WebExAppRequestForm";

const schema = yup.object({
  title: yup.string().trim().required("عنوان الاستفسار مطلوب"),
  meeting_at: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .required("تاريخ الاستفسار مطلوب"),
      time: yup
        .date()
        .typeError("التاريخ غير صالح")
        .required("وقت الاستفسار مطلوب"),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (meeting_at: { time: Date; date: Date }) {
        const date = meeting_at?.date;
        const time = meeting_at?.time;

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
});
type Props = {
  open: boolean;
  onClose: () => void;
};
export default function CreateWebAppRequestModal({ open, onClose }: Props) {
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
      return createWebExRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-webEx-request"] });
        invalidateChartQueries(queryClient, "webex-meetings");
        toast.success({
          title: "تم الإرسال بنجاح!",
          msg: "تم إرسال الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
        });
        reset();
        onClose();
      } else {
        toast.error({
          title: "حدث خطأ",
          msg: data?.message,
        });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({
        title: "حدث خطأ",
        msg: err?.response?.data?.message || "حدث خطأ غير متوقع",
      });
    },
  });
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={"طلب اجتماع WebEx"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <WebExAppRequestForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
