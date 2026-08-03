import { editHospitalityRequestService } from "@/services/hospitalityRequest";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { getTodayDate } from "@/utils/helpers/getTodayDate";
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
import { THospitalityRequest } from "../../hospitalityRequest.type";
import HospitalityRequestForm from "../HospitalityRequestForm";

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

  number_of_people: yup
    .mixed()
    .test("is-valid-number", "عدد الأشخاص يجب أن يكون رقماً", (value) => {
      if (!value) return true;
      const num = typeof value === "number" ? value : Number(value);
      return !isNaN(num);
    })
    .test("is-integer", "عدد الأشخاص يجب أن يكون رقم صحيح", (value) => {
      if (!value) return true;
      const num = typeof value === "number" ? value : Number(value);
      return Number.isInteger(num);
    })
    .test("min-value", "يجب أن يكون عدد الأشخاص على الأقل 1", (value) => {
      if (!value) return true;
      const num = typeof value === "number" ? value : Number(value);
      return num >= 1;
    })
    .optional(),

  reason_for_hospitality: yup
    .string()
    .trim()
    .max(255, "سبب الضيافة طويل جداً")
    .optional(),
});

interface Props {
  request: THospitalityRequest;
  editing?: boolean;
  onClose: () => void;
  openEditMode: () => void;
}

export default function EditHospitalityForm({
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
      reserved_at: {
        date: request?.reserved_at?.date
          ? new Date(request.reserved_at.date)
          : undefined,
        time: request?.reserved_at?.time
          ? parseTimeStringToDate(request.reserved_at.time)
          : undefined,
      },
      number_of_people: request?.number_of_people || undefined,
      reason_for_hospitality: request?.reason_for_hospitality || "",
    },
    disabled: !isEditing,
  });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editHospitalityRequestService({
        sendData: formData,
        id: request?.id || "",
      });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-hospitality-request"],
        });
        invalidateChartQueries(queryClient, "hospitality-request");
        queryClient.invalidateQueries({
          queryKey: ["show-hospitality-request", request?.id],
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
        <HospitalityRequestForm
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
