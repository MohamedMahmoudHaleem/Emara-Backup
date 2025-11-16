import { createHallReservationService } from "@/services/hallReservation";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import {
  IHallReservation,
  IHallReservationForm,
} from "../types/hallReservation.type";
import HallReservationForm from "./HallReservationForm";

const schema = yup.object({
  hall_name: yup.string().required("اسم القاعة مطلوب"),
  date: yup.date().required("تاريخ الحجز مطلوب"),
  time: yup.date().required("وقت الحجز مطلوب"),
  reason: yup
    .string()
    .max(255, "سبب الحجز طويل جداً")
    .required("سبب الحجز مطلوب"),
  people_count: yup
    .number()
    .typeError("عدد الأشخاص يجب أن يكون رقماً")
    .integer("عدد الأشخاص يجب أن يكون رقم صحيح")
    .min(1, "يجب أن يكون عدد الأشخاص على الأقل 1")
    .required("عدد الأشخاص مطلوب"),
});

type Props = {
  open: boolean;
  onClose: () => void;
  data?: IHallReservation | null;
};

export default function CreateHallReservationModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm<IHallReservationForm>({
    resolver: yupResolver(schema),
  });

  const { handleSubmit, reset } = methods;

  const onSubmit = handleSubmit((data) => addMediaCoverage.mutate(data));

  const addMediaCoverage = useMutation({
    mutationFn: async (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createHallReservationService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-hall-reservation"],
        });
        reset();
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء طلب حجز القاعة.",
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
    <CustomModal
      open={open}
      onClose={onClose}
      title={"طلب حجز القاعة"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <HallReservationForm />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
