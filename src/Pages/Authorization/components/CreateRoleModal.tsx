import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import CustomModal from "@Components/CustomModal";
import { SvgColor } from "@Components/SvgColor";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IRoleForm } from "../types/role.type";
import RoleForm from "../components/RoleForm";
import { createRoleService } from "@/services/authorization";

const schema = yup.object({
  name: yup.string().trim().required("اسم الدور مطلوب"),
  permissions: yup
    .array(yup.number().integer().positive().required("صلاحيات الدور مطلوبة"))
    .required("صلاحيات الدور مطلوبة"),
});

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CreateRoleModal({ open, onClose }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm<IRoleForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      permissions: [],
    },
  });

  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => createRoleService({ sendData }),
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-roles"],
        });
        reset();
        toast.success({
          title: "تم إنشاء الدور بنجاح",
          msg: "تم إنشاء دور.",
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
    <CustomModal
      open={open}
      onClose={onClose}
      title={"إنشاء دور"}
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <RoleForm onClose={onClose} isLoading={isPending} />
        </form>
      </FormProvider>
    </CustomModal>
  );
}
