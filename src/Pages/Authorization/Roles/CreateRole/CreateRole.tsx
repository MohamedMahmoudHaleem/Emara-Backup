import BreadCrumbs from "@/Components/BreadCrumbs";
import { createRoleService } from "@/services/authorization";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import { yupResolver } from "@hookform/resolvers/yup";
import { Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useToaster from "@utils/hooks/useSnackbar";
import { FormProvider, useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
import RoleForm from "../components/RoleForm";
import { IRoleForm } from "../types/role.type";

const schema = yup.object({
  name: yup.string().trim().required("اسم الدور مطلوب"),
  permissions: yup
    .array(yup.number().integer().positive().required("صلاحيات الدور مطلوبة"))
    .min(1, "صلاحيات الدور مطلوبة")
    .required("صلاحيات الدور مطلوبة"),
});

export default function CreateRole() {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const nav = useNavigate();

  const methods = useForm<IRoleForm>({
    resolver: yupResolver(schema),
    defaultValues: {
      name: "",
      permissions: [],
    },
  });

  const { handleSubmit, setError } = methods;

  const onSubmit = handleSubmit((data) => mutate(data));

  const { mutate, isPending } = useMutation({
    mutationFn: async (sendData: TObject) => createRoleService({ sendData }),
    onSuccess: (data) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({
          queryKey: ["get-roles"],
        });
        toast.success({
          title: "تم إنشاء الدور بنجاح",
          msg: "تم إنشاء دور.",
        });
        nav("/authorization/roles");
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
          { name: "إضافة دور جديد" },
        ]}
      />

      <Typography variant="h6" fontWeight={700} sx={{ mt: "40px", mb: 1 }}>
        إضافة دور جديد
      </Typography>
      <Typography variant="subtitle1" sx={{ mb: "40px" }}>
        أنشىء دور وصلاحية للمستخدمين
      </Typography>

      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <RoleForm onClose={() => nav(-1)} isLoading={isPending} />
        </form>
      </FormProvider>
    </>
  );
}
