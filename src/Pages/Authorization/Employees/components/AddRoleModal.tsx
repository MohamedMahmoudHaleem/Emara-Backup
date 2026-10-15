import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { addEmployeeRoleService } from "@/services/authorization";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IEmployee } from "../employee.type";
import EmployeeForm from "../EmployeeForm";

const schema = yup.object({
  role_id: yup.number().required("الدور مطلوب"),
});

type Props = {
  open: boolean;
  employee?: IEmployee | null;
  onClose: () => void;
};

export default function AddRoleModal({ open, employee, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="إضافة دور"
      icon={<SvgColor src="/assets/images/icons/file.svg" color="#067647 " />}
    >
      {open && <AddRoleForm employee={employee} onClose={onClose} />}
    </CustomModal>
  );
}

function AddRoleForm({
  employee,
  onClose,
}: Omit<Props, "open">) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const methods = useForm({ resolver: yupResolver(schema) });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => {
      if (employee?.id)
        return await addEmployeeRoleService({
          sendData,
          id: employee?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-employees"],
        });

        toast.success({
          title: "تمت إضافة الدور بنجاح",
          msg: "تمت إضافة الدور للموظف.",
        });
        onClose();
      } else {
        toast.error({ msg: data?.message });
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
        <EmployeeForm
          employee={employee}
          isLoading={isPending}
          onClose={onClose}
          btnText="إضافة"
        />
      </form>
    </FormProvider>
  );
}
