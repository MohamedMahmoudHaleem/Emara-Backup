import { editMediaCoverageService } from "@/services/mediaCoverage";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { formatDateServer } from "@/utils/helpers/formatDateServer";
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
import { TMediaCoverage } from "../../mediaCoverage.type";
import HospitalityRequestForm from "../MediaCoverageForm";

const schema = yup.object({
  coverage_at: yup
    .object({
      date: yup
        .date()
        .typeError("التاريخ غير صالح")
        .min(getTodayDate(), "يجب ان يكون التاريخ في المستقبل")
        .required("تاريخ التغطية مطلوب"),
      time: yup
        .date()
        .typeError("التاريخ غير صالح")
        .required("وقت التغطية مطلوب"),
    })
    .test(
      "future-time",
      "يجب اختيار وقت في المستقبل",
      function (coverage_at: { time: Date; date: Date }) {
        const date = coverage_at?.date;
        const time = coverage_at?.time;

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
  reason_for_coverage: yup
    .string()
    .trim()
    .max(255, "سبب التغطية طويل جداً")
    .required("سبب التغطية مطلوب"),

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
});

interface Props {
  request: TMediaCoverage;
  editing?: boolean;
  onClose: () => void;
  openEditMode: () => void;
}

export default function EditMediaCoverageForm({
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
      coverage_at: {
        date: formatDateServer(request?.coverage_at),
        time: parseTimeStringToDate(request.coverage_at.time),
      },
      number_of_people: request?.number_of_people || undefined,
      reason_for_coverage: request?.reason_for_coverage || "",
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
        return await editMediaCoverageService({
          sendData: formData,
          id: request?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-media-coverage"],
        });
        invalidateChartQueries(queryClient, "media-coverage");
        queryClient.invalidateQueries({
          queryKey: ["show-media-coverage", request?.id],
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
