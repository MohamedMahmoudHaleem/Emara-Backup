import { editEmployeeService } from "@/services/authorization";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IEmployee } from "../employee.type";
import EmployeeForm from "../EmployeeForm";

const schema = yup.object({
  role_id: yup.number().required("الدور مطلوب"),
});

type Props = {
  onClose: () => void;
  employee?: IEmployee | null;
  editing?: boolean;
  openEditMode: () => void;
};
export default function EditEmployeeForm({
  onClose,
  editing,
  employee,
  openEditMode,
}: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      role_id: employee?.role?.id as number,
    },
    disabled: !isEditing,
  });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => {
      if (employee?.id)
        return await editEmployeeService({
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
          title: "تم تحديث الدور بنجاح",
          msg: "تم تحديث الدور.",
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
        <EmployeeForm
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
