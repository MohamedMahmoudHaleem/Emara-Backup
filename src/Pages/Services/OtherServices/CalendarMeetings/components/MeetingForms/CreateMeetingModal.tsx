import CustomModal from "@/Components/CustomModal";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import { createMeetingsService } from "@/services/meetings";
import MeetingForm from "./MeetingForm";

type Props = {
  open: boolean;
  onClose: () => void;
};

const schema = yup.object().shape({
  title: yup.string().required("عنوان الاجتماع مطلوب"),
  type: yup.string().required("طريقة الاجتماع مطلوبة"),
  scheduled_date: yup.date().required("تاريخ الاجتماع مطلوب"),
  scheduled_time: yup.date().required("وقت الاجتماع مطلوب"),
  duration: yup.string().required("مدة الاجتماع مطلوبة"),
  location: yup.string().when("type", {
    is: (val: string) => val === "offline" || val === "hybrid",
    then: (schema) => schema.required("مكان الاجتماع مطلوب"),
  }),
  meeting_link: yup.string().when("type", {
    is: (val: string) => val === "online" || val === "hybrid",
    then: (schema) => schema.required("رابط الاجتماع مطلوب"),
  }),
  reminder: yup.string().required("التذكير مطلوب"),
  description: yup.string().required("الوصف مطلوب"),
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
      scheduled_date: undefined,
      scheduled_time: undefined,
      duration: "",
      location: "",
      meeting_link: "",
      reminder: "",
      description: "",
      user_ids: [],
    },
  });

  const { handleSubmit, reset } = methods;

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: any) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      await createMeetingsService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
        toast.success({
          title: "تم الإضافة بنجاح",
          msg: "تم إنشاء الاجتماع الجديد.",
        });
        reset();
        onClose();
      } else {
        toast.error(data?.message || "حدث خطأ أثناء الإرسال");
      }
    },
    onError: () => {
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
