import { useState } from "react";

import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";

import { editMeetingsRequestService } from "@/services/meetings";
import { IUser } from "@/types/user.type";
import { parseTimeStringToDate } from "@/utils/helpers/parseTimeStringToDate";
import MeetingForm from "../MeetingForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
import { isToday } from "date-fns";

type Props = {
  onClose: () => void;
  meetingData?: any;
  editing?: boolean;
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
        .optional(),
      time: yup.date().typeError("التاريخ غير صالح").optional(),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (scheduled_at: { time?: Date; date?: Date }) {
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

export default function EditMeetingForm({
  onClose,
  meetingData,
  editing,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: meetingData?.title || "",
      type: meetingData?.type?.value || "",
      scheduled_at: {
        date: meetingData?.scheduled_at?.string
          ? new Date(meetingData?.scheduled_at?.string)
          : undefined,
        time: meetingData?.scheduled_at?.time
          ? parseTimeStringToDate(meetingData?.scheduled_at?.time)
          : undefined,
      },
      duration: meetingData?.duration || "",
      location: meetingData?.location || "",
      link: meetingData?.link || "",
      reminder: meetingData?.reminder || "",
      description: meetingData?.description || "",
      user_ids: meetingData?.users?.map((user: IUser) => user?.id) || [],
    },
    disabled: !isEditing,
  });

  const { handleSubmit, reset } = methods;

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: any) => {
      const formData = new FormData();
      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editMeetingsRequestService({
        sendData: formData,
        id: meetingData.id,
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-meetings"] });
        queryClient.invalidateQueries({
          queryKey: ["show-meeting", meetingData?.id],
        });
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل تفاصيل الاجتماع الخاص بك، وسيتم إرسال إشعارات إلى جميع الحضور",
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
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <MeetingForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
