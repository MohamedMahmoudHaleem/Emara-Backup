import { createMaintenanceRequestService } from "@/services/maintenance";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import MaintenanceRequestForm from "./MaintenanceRequestForm";

const schema = yup.object({});

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateMaintenanceRequestModal({
  open,
  onClose,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit } = methods;

  const onSubmit = handleSubmit((data) => {
    addMaintenanceRequest.mutate(data);
  });

  const addMaintenanceRequest = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return createMaintenanceRequestService({ sendData: formData });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-maintenance"] });
        toast.success({
          title: "تم إرسال الطلب بنجاح",
          msg: "تم إنشاء طلب صيانة جديد.",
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
      title={"طلب صيانة جديد"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <MaintenanceRequestForm onClose={onClose} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
