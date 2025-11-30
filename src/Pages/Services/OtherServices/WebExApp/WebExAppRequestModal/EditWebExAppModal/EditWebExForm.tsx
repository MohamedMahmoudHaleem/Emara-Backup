import { editWebExRequestService } from "@/services/webEx";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { parseTimeStringToDate } from "@/utils/helpers/parseTimeStringToDate";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { TWebExAppMeetingRequest } from "../../WebExAppTypes";
import WebExAppRequestForm from "../WebExAppRequestForm";
const schema = yup.object({
  title: yup.string().trim().optional(),
  meeting_at: yup.object({
    date: yup
      .date()
      .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
      .optional(),
    time: yup
      .date()
      .min(new Date(), "يجب ان يكون التاريخ في المستقبل")
      .optional(),
  }),
});
interface Props {
  request: TWebExAppMeetingRequest;
  editing?: boolean;
  onClose: () => void;
}
export default function EditWebExForm({ request, editing, onClose }: Props) {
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
  const { handleSubmit } = methods;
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
        queryClient.invalidateQueries({
          queryKey: ["show-webEx-request", request?.id],
        });
        toast.success({
          title: "تم ارسال الطلب بنجاح",
          msg: "تم انشاء طلب جديد",
        });
        onClose();
      } else {
        toast.error({ title: "حدث خطأ", msg: data?.message });
      }
    },
    onError: () => {
      toast.error({ msg: "حدث خطاء ما" });
    },
  });
  return (
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <WebExAppRequestForm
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
