import { editHospitalityRequestService } from "@/services/HospitalityRequest";
import { formatTimeString } from "@/services/TimeFormating/formatTimeString";
import { parseTimeStringToDateObj } from "@/services/TimeFormating/parseTimeStringToDateObj";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { THospitalityRequest } from "../../HospitalityRequest.type";
import HospitalityRequestForm from "../HospitalityRequestForm";

const schema = yup.object({
  reserved_at: yup.object({
    date: yup.date().optional(),
    time: yup.date().optional(),
  }),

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
      reserved_at: {
        date: request?.reserved_at?.date
          ? new Date(request.reserved_at.date)
          : undefined,
        time: request?.reserved_at?.time
          ? parseTimeStringToDateObj(request.reserved_at.time)
          : undefined,
      },
      number_of_people: request?.number_of_people || undefined,
      reason_for_hospitality: request?.reason_for_hospitality || "",
    },
    disabled: !isEditing,
  });

  const { handleSubmit } = methods;
  const onSubmit = handleSubmit((data) => {
    const formattedData = {
      ...data,
      reserved_at: {
        ...data.reserved_at,
        time: data?.reserved_at?.time
          ? formatTimeString(data.reserved_at.time)
          : request.reserved_at?.time,
      },
    };
    console.log("✌️ ~ EditHospitalityForm ~ data:", data);
    editHospitalityRequest.mutate(formattedData);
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
  );
}
