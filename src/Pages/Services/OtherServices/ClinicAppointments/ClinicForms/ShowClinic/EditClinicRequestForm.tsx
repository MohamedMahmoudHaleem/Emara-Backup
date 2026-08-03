import { editClinicService } from "@/services/clinic";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { parseTimeStringToDate } from "@/utils/helpers/parseTimeStringToDate";
import { yupResolver } from "@hookform/resolvers/yup";
import { invalidateChartQueries } from "@/utils/helpers/invalidateChartQueries";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { isToday } from "date-fns";
import { IClinic } from "../../types/clinic.type";
import ClinicForm from "../ClinicForm";
import { getTodayDate } from "@/utils/helpers/getTodayDate";

const schema = yup.object({
  reserved_at: yup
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
      function (reserved_at: { time?: Date; date?: Date }) {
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
  reason: yup
    .string()
    .trim()
    .max(255, "سبب الحجز طويل جداً")
    .required("سبب الحجز مطلوب"),
});

type Props = {
  onClose: () => void;
  request?: IClinic | null;
  editing?: boolean;
  openEditMode: () => void;
};

export default function EditClinicRequestForm({
  onClose,
  editing,
  request,
  openEditMode,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      reserved_at: {
        date: request?.reserved_at?.string
          ? new Date(request?.reserved_at?.string)
          : undefined,
        time: parseTimeStringToDate(request?.reserved_at?.time),
      },
      reason: request?.reason || "",
    },
    disabled: !isEditing,
  });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });
      if (request?.id)
        return await editClinicService({
          sendData: formData,
          id: request?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-clinic"],
        });
        invalidateChartQueries(queryClient, "clinic");
        queryClient.invalidateQueries({
          queryKey: ["show-clinic", request?.id],
        });
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل الطلب الخاص بك، وسيتم مراجعته من قِبل الإدارة المختصة",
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
    <FormProvider {...methods}>
      <form onSubmit={onSubmit}>
        <ClinicForm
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
