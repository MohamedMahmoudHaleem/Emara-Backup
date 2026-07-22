import BreadCrumbs from "@/Components/BreadCrumbs";
import { editRoleService } from "@/services/authorization";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import RoleForm from "../components/RoleForm";
import { IRole } from "../types/role.type";
import { useSearchParams } from "react-router-dom";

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
  const [, setSearchParams] = useSearchParams();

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
    <>
      <BreadCrumbs
        crumbs={[
          { name: "الرئيسية", path: "/" },
          { name: "الأدوار والصلاحيات", path: "/authorization/roles" },
          { name: isEditing ? "تعديل الدور" : "عرض الدور" },
        ]}
      />

      <Typography variant="h6" fontWeight={700} sx={{ mt: "40px", mb: 1 }}>
        {isEditing ? "تعديل الدور" : "عرض الدور"}
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: "40px" }}>
        أنشىء دور وصلاحية للمستخدمين
      </Typography>
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <RoleForm
            isLoading={isPending}
            onClose={onClose}
            {...(!isEditing
              ? {
                  btnClick: () => {
                    setIsEditing(true);
                    setSearchParams({ edit: "true" });
                  },
                  btnText: "تعديل",
                }
              : { btnText: "حفظ التغييرات" })}
          />
        </form>
      </FormProvider>
    </>
  );
}
