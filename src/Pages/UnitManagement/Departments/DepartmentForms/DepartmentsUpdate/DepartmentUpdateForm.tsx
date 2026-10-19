import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { editDepartmentService } from "@/services/department";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IDepartment } from "../../department.type";
import { departmentInputs } from "../department.inputs";

const schema = yup.object({
  department_id: yup.number().integer().positive().optional(),
  name: yup.string().trim().required("الاسم مطلوب"),
  description: yup.string().trim().required("الوصف مطلوب"),
  manager_id: yup.number().integer().positive().required("يجب اختيار مدير"),
  manager_role_id: yup
    .number()
    .integer()
    .positive()
    .required("يجب اختيار دور المدير"),
  general_manager_id: yup
    .number()
    .integer()
    .positive()
    .required("يجب اختيار مدير عام"),
  general_manager_role_id: yup
    .number()
    .integer()
    .positive()
    .required("يجب اختيار دور المدير العام"),
  employee_ids: yup
    .array(yup.number().integer().positive().required("يجب اختيار موظفين"))
    .required("يجب اختيار موظفين"),
  employee_role_id: yup
    .number()
    .integer()
    .positive()
    .required("يجب اختيار دور الموظفين"),
  storage: yup
    .number()
    .integer("يجب ان يكون رقم صحيح")
    .positive("يجب ان يكون رقم صحيح")
    .required("المساحة التخزينية مطلوبة"),
  attachment: yup
    .mixed()
    .test(
      "file_size_must_be_less_than_2MB",
      "يجب ألا يتجاوز حجم الملف 2 ميجابايت",
      (value: any) => {
        if (!value || value?.id) return true;
        return value && value.size <= 2 * 1024 * 1024;
      },
    )
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (!value || value?.id) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    })
    .nullable()
    .optional(),
});

type Props = {
  department: IDepartment;
  onClose: () => void;
  onSuccess?: () => void;
};

export default function DepartmentUpdateForm({
  department,
  onClose,
  onSuccess,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      department_id: department?.department_id ?? undefined,
      name: department?.name,
      description: department?.description,
      manager_id: department?.manager?.id,
      manager_role_id: department?.manager_role?.id,
      general_manager_id: department?.general_manager?.id,
      general_manager_role_id: department?.general_manager_role?.id,
      employee_ids: department?.employees?.map((emp) => emp.id),
      employee_role_id: department?.employee_role?.id,
      storage: department?.storage,
      attachment: department?.attachment,
    },
  });
  const { handleSubmit, reset, setError } = methods;

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return editDepartmentService({ sendData: formData, id: department?.id });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-departments"] });
        queryClient.invalidateQueries({
          queryKey: ["show-department", department?.id],
        });
        onSuccess?.();
        toast.success({
          title: "تم حفظ التغييرات بنجاح!",
          msg: "تم تعديل بيانات الإدارة",
        });
        reset();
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
        <DynamicForm inputs={departmentInputs} />

        <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
          <Button
            loading={isPending}
            type="submit"
            variant="contained"
            fullWidth
          >
            حفظ التغييرات
          </Button>
          <Button
            disabled={isPending}
            onClick={onClose}
            variant="outlined"
            fullWidth
          >
            إغلاق
          </Button>
        </Box>
      </form>
    </FormProvider>
  );
}
