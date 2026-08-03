import { editWebExRequestService } from "@/services/webEx";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { parseTimeStringToDate } from "@/utils/helpers/parseTimeStringToDate";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import { TWebExAppMeetingRequest } from "../../WebExAppTypes";
import WebExAppRequestForm from "../WebExAppRequestForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  title: yup.string().trim().optional(),
  meeting_at: yup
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
      function (meeting_at: { time?: Date; date?: Date }) {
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
interface Props {
  request: TWebExAppMeetingRequest;
  editing?: boolean;
  onClose: () => void;
  openEditMode: () => void;
}
export default function EditWebExForm({
  request,
  editing,
  onClose,
  openEditMode,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);
  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: request?.title,
      meeting_at: {
        date: request?.meeting_at?.date
          ? new Date(request?.meeting_at?.date)
          : undefined,
        time: request?.meeting_at?.time
          ? parseTimeStringToDate(request?.meeting_at?.time)
          : undefined,
      },
    },
    disabled: !isEditing,
  });
  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });
  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();
      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });
      if (request?.id)
        return await editWebExRequestService({
          sendData: formData,
          id: request?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-webEx-request"] });
        invalidateChartQueries(queryClient, "webex-meetings");
        queryClient.invalidateQueries({
          queryKey: ["show-webEx-request", request?.id],
        });
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
        });
        onClose();
      } else {
        toast.error({ title: "حدث خطأ", msg: data?.message });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });
  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <WebExAppRequestForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? {
                btnClick: () => {
                  setIsEditing(true);
                  openEditMode();
                },
                btnText: "تعديل",
              }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
