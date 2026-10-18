import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { createDepartmentService } from "@/services/department";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { IDepartment } from "../department.type";
import { departmentInputs } from "./department.inputs";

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
        if (!value) return true;
        return value && value.size <= 2 * 1024 * 1024;
      },
    )
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (!value) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    })
    .nullable()
    .optional(),
});

type Props = {
  open: boolean;
  onClose: () => void;
  department?: IDepartment;
  onSuccess?: () => void;
};

export default function DepartmentCreateModal({
  open,
  onClose,
  department,
  onSuccess,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      department_id: department?.id,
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

      return createDepartmentService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-departments"] });
        if (department?.id)
          queryClient.invalidateQueries({
            queryKey: ["show-department", department?.id],
          });
        onSuccess?.();

        toast.success({
          title: "تمت الإضافة بنجاح!",
          msg: "تم إضافة إدارة جديدة",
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

  useEffect(() => {
    if (!department?.id) return;
    reset({ department_id: department?.id });
  }, [reset, department?.id]);

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title={`إضافة إدارة ${department ? "فرعية" : "جديدة"}`}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/manage/department.svg"
          color="#067647"
        />
      }
    >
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
              إضافة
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
    </CustomModal>
  );
}
