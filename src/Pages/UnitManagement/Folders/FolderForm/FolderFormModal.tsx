import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import {
  createFolderService,
  editFolderService,
  showFolderService,
} from "@/services/folders";
import { TObject } from "@/utils/connection/network";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { INode } from "../folder.type";

const schema = yup.object({
  name: yup
    .string()
    .max(255, "عنوان المجلد طويل جداً")
    .trim()
    .required("عنوان المجلد مطلوب"),
  department_id: yup
    .number()
    .typeError("يجب اختيار الإدارة التابعة")
    .integer()
    .positive()
    .required("يجب اختيار الإدارة التابعة"),
});

type FolderFormValues = yup.InferType<typeof schema>;

type TSelectOption = { label: string; value: number };

type Props = {
  open: boolean;
  onClose: () => void;
  folderId?: number;
};

export default function FolderFormModal({ open, onClose, folderId }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const isEdit = !!folderId;

  const methods = useForm<FolderFormValues>({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset, setError } = methods;

  const { data: folder, isFetching } = useQuery<INode>({
    queryFn: () => showFolderService({ id: folderId as number }),
    queryKey: ["show-folder", folderId],
    enabled: open && isEdit,
  });

  const { data: departmentsOptions } = useQuery<TSelectOption[]>({
    queryKey: ["get-departments-select-options"],
    queryFn: () => getDepartmentsOptionsService(),
    enabled: open,
  });

  // fill the form with the folder in edit mode, and clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (!isEdit) {
      reset({});
      return;
    }

    if (!folder) return;

    reset({
      name: folder.name,
      department_id: folder.department_id ?? undefined,
    });
  }, [open, isEdit, folder, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: (submitData: TObject) => {
      const formData = new FormData();

      Object.entries(submitData).forEach(([key, value]) => {
        appendFormData(formData, key, value);
      });

      return folderId
        ? editFolderService({ sendData: formData, id: folderId })
        : createFolderService({ sendData: formData });
    },
    onSuccess: (data: any) => {
      if (data?.code === 200) {
        queryClient.invalidateQueries({ queryKey: ["get-folders"] });
        if (isEdit)
          queryClient.invalidateQueries({
            queryKey: ["show-folder", folderId],
          });

        toast.success({
          title: isEdit ? "تم التعديل بنجاح!" : "تمت الإضافة بنجاح!",
          msg: isEdit ? "تم تعديل بيانات المجلد" : "تم إضافة مجلد جديد",
        });
        reset({});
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
      isLoading={isFetching}
      title={isEdit ? "تعديل المجلد" : "إضافة مجلد جديد"}
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/document.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm
            inputs={[
              {
                type: "text",
                name: "name",
                label: "عنوان المجلد",
                placeholder: "أدخل عنوان المجلد",
                required: true,
              },
              {
                type: "select",
                name: "department_id",
                label: "الإدارة التابعة",
                placeholder: "حدّد الإدارة التابعة",
                options: departmentsOptions ?? [],
                required: true,
              },
            ]}
          />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              {isEdit ? "حفظ التعديلات" : "إضافة"}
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
