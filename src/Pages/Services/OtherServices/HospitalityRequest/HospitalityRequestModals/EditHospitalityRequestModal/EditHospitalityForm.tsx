import { editHospitalityRequestService } from "@/services/HospitalityRequest";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDate } from "@/utils/helpers/formatHiredAt";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ar } from "date-fns/locale";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { THospitalityRequest } from "../../HospitalityRequest.type";
import HospitalityRequestForm from "../HospitalityRequestForm";

const schema = yup.object({
  hospitality_date: yup
    .string()
    .nullable()
    .test("date-format", "تنسيق التاريخ يجب أن يكون YYYY-MM-DD", (value) => {
      if (!value || value === "") return true;
      return /^\d{4}-\d{2}-\d{2}$/.test(value);
    })
    .optional(),

  hospitality_time: yup
    .string()
    .nullable()
    .test(
      "time-format",
      "تنسيق الوقت يجب أن يكون h:mmAM/PM مثل 2:30PM أو 9:00AM",
      (value) => {
        if (!value || value === "") return true;
        return /^(1[0-2]|[1-9]):[0-5][0-9](AM|PM)$/i.test(value);
      }
    )
    .optional(),

  number_of_people: yup
    .mixed()
    .test("is-valid-number", "عدد الأشخاص يجب أن يكون رقماً", (value) => {
      if (value === undefined || value === null || value === "") return true;
      const num = typeof value === "number" ? value : Number(value);
      return !isNaN(num);
    })
    .test("is-integer", "عدد الأشخاص يجب أن يكون رقم صحيح", (value) => {
      if (value === undefined || value === null || value === "") return true;
      const num = typeof value === "number" ? value : Number(value);
      return Number.isInteger(num);
    })
    .test("min-value", "يجب أن يكون عدد الأشخاص على الأقل 1", (value) => {
      if (value === undefined || value === null || value === "") return true;
      const num = typeof value === "number" ? value : Number(value);
      return num >= 1;
    })
    .optional(),

  reason_for_hospitality: yup
    .string()
    .max(255, "سبب الضيافة طويل جداً")
    .optional(),
});

interface Props {
  request: THospitalityRequest;
  editing?: boolean;
  onClose: () => void;
}

export default function EditHospitalityForm({
  request,
  editing,
  onClose,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      hospitality_date: formatDate(request?.date) || "",
      hospitality_time: request?.time || "",
      number_of_people: request?.number_of_people || undefined,
      reason_for_hospitality: request?.reason_for_hospitality || "",
    },
    disabled: !isEditing,
  });

  const { handleSubmit } = methods;
  const onSubmit = handleSubmit((data) => {
    editHospitalityRequest.mutate(data);
  });

  const editHospitalityRequest = useMutation({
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
        toast.success({
          title: "تم التعديل بنجاح",
          msg: "تم تعديل الطلب بنجاح",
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
    <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ar}>
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <HospitalityRequestForm
            onClose={onClose}
            {...(!isEditing
              ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
              : { btnText: "حفظ التغييرات" })}
          />
        </form>
      </FormProvider>
    </LocalizationProvider>
  );
}
