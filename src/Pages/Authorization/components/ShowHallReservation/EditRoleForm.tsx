import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IRole } from "../../types/role.type";
import { editRoleService } from "@/services/authorization";
import RoleForm from "../RoleForm";

const schema = yup.object({
  name: yup.string().trim().required("اسم الدور مطلوب"),
  permissions: yup
    .array(yup.number().integer().positive().required("صلاحيات الدور مطلوبة"))
    .required("صلاحيات الدور مطلوبة"),
});

type Props = {
  onClose: () => void;
  role?: IRole | null;
  editing?: boolean;
};
export default function EditRoleForm({ onClose, editing, role }: Props) {
  const queryClient = useQueryClient();
  const toast = useToaster();

  const [isEditing, setIsEditing] = useState(editing);

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: role?.name ?? "",
      permissions: role?.permissions?.map((p) => p?.id) ?? [],
    },
    disabled: !isEditing,
  });

  const { handleSubmit, setError } = methods;
  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => {
      if (role?.id)
        return await editRoleService({
          sendData,
          id: role?.id,
        });
    },
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-roles"],
        });
        queryClient.invalidateQueries({
          queryKey: ["show-role", role?.id],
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
        <RoleForm
          isLoading={isPending}
          onClose={onClose}
          {...(!isEditing
            ? { btnClick: () => setIsEditing(true), btnText: "تعديل" }
            : { btnText: "حفظ التغييرات" })}
        />
      </form>
    </FormProvider>
  );
}
