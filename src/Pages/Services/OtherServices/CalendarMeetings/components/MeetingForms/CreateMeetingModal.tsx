import CustomModal from "@/Components/CustomModal";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import { createMeetingsService } from "@/services/meetings";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import MeetingForm from "./MeetingForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { isToday } from "date-fns";

type Props = {
  open: boolean;
  onClose: () => void;
};

const schema = yup.object().shape({
  title: yup.string().trim().required("عنوان الاجتماع مطلوب"),
  type: yup.string().trim().required("طريقة الاجتماع مطلوبة"),
  scheduled_at: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .required("تاريخ الاجتماع مطلوب"),
      time: yup
        .date()
        .typeError("التاريخ غير صالح")
        .required("وقت الاجتماع مطلوب"),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (scheduled_at: { time: Date; date: Date }) {
        const date = scheduled_at?.date;
        const time = scheduled_at?.time;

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
  duration: yup.string().trim().required("مدة الاجتماع مطلوبة"),
  location: yup
    .string()
    .trim()
    .when("type", {
      is: (val: string) => val === "offline" || val === "hybrid",
      then: (schema) => schema.required("مكان الاجتماع مطلوب"),
    }),
  link: yup
    .string()
    .trim()
    .url("رابط الاجتماع غير صالح")
    .when("type", {
      is: (val: string) => val === "online" || val === "hybrid",
      then: (schema) => schema.required("رابط الاجتماع مطلوب"),
    }),
  reminder: yup.string().trim().required("التذكير مطلوب"),
  description: yup.string().trim().required("الوصف مطلوب"),
  user_ids: yup.array().of(yup.number()).min(1, "برجاء اختيار المشاركين"),
});

export default function CreateMeetingModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: "",
      type: "",
      duration: "",
      location: "",
      link: "",
      reminder: "",
      description: "",
      user_ids: [],
    },
  });

  const { handleSubmit, reset, setError } = methods;

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: any) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      await createMeetingsService({ sendData: formData });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
      toast.success({
        title: "تم الإضافة بنجاح",
        msg: "تم إنشاء الاجتماع الجديد.",
      });
      reset();
      onClose();
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ أثناء الإرسال" });
    },
  });

  const onSubmit = handleSubmit((data) => mutate(data));

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={"اضافة اجتماع جديد"}
      icon={<img src="/assets/images/icons/file.svg" alt="" />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <MeetingForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
