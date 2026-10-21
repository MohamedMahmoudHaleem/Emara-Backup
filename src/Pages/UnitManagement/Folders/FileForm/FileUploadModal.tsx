import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import { uploadFolderFileService } from "@/services/folders";
import { appendFormData } from "@/utils/helpers/appendFormData";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { FILE_PERMISSIONS, TFilePermission } from "../folder.type";
import FolderParticipants from "../FolderForm/FolderParticipants";

const schema = yup.object({
  name: yup
    .string()
    .max(255, "عنوان الملف طويل جداً")
    .trim()
    .required("عنوان الملف مطلوب"),
  // only used to load the participants, it's not sent
  department_id: yup
    .number()
    .typeError("يجب اختيار الإدارة التابعة")
    .required("يجب اختيار الإدارة التابعة"),
  participants: yup
    .array(
      yup.object({
        user_id: yup
          .number()
          .typeError("يجب اختيار المشارك")
          .required("يجب اختيار المشارك"),
        permission: yup
          .mixed<TFilePermission>()
          .oneOf(
            FILE_PERMISSIONS.map(({ value }) => value),
            "يجب اختيار الصلاحية",
          )
          .required("يجب اختيار الصلاحية"),
      }),
    )
    .optional(),
  file: yup.mixed<File>().required("الملف مطلوب"),
});

type FileFormValues = yup.InferType<typeof schema>;

type TSelectOption = { label: string; value: number };

type Props = {
  open: boolean;
  onClose: () => void;
  folderId: number;
  /** the current folder department, pre-filled to load its participants */
  departmentId?: number | null;
};

export default function FileUploadModal({
  open,
  onClose,
  folderId,
  departmentId,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const {
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = methods;

  useEffect(() => {
    if (open)
      reset({ department_id: departmentId ?? undefined, participants: [] });
  }, [open, departmentId, reset]);

  const { data: departmentsOptions } = useQuery<TSelectOption[]>({
    queryKey: ["get-departments-select-options"],
    queryFn: () => getDepartmentsOptionsService(),
    enabled: open,
  });

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: ({ name, file, participants }: FileFormValues) => {
      const formData = new FormData();

      appendFormData(formData, "files", [
        { file, name, participants: participants ?? [] },
      ]);

      return uploadFolderFileService({ folderId, sendData: formData });
    },
    onSuccess: (data: any) => {
      // create responds with 201
      if (data?.success || [200, 201].includes(data?.code)) {
        queryClient.invalidateQueries({ queryKey: ["get-folder-children"] });
        queryClient.invalidateQueries({ queryKey: ["get-folders"] });

        toast.success({
          title: "تمت الإضافة بنجاح!",
          msg: "تم رفع الملف بنجاح",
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
      title="إضافة ملف جديد"
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/file.svg"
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
                label: "عنوان الملف",
                placeholder: "أدخل عنوان الملف",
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

          <FolderParticipants permissions={FILE_PERMISSIONS} />

          <Box sx={{ mt: 2 }}>
            <FileInput
              control={control}
              id="file"
              label="المرفقات"
              required
              errorMessage={errors?.file?.message}
            />
          </Box>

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
