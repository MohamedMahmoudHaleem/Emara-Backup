import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import FileInput from "@/Components/FileInput/FileInput";
import { SvgColor } from "@/Components/SvgColor";
import { SUPPORTED_FORMATS } from "@/constants/fileFormats";
import { uploadFolderFileService } from "@/services/folders";
import { appendFormData } from "@/utils/helpers/appendFormData";
import {
  DEFAULT_ERROR_MESSAGE,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { FILE_PERMISSIONS } from "../folder.type";
import FolderParticipants from "../FolderForm/FolderParticipants";
import {
  mergeParticipants,
  participantsSchema,
} from "../FolderForm/participants.utils";

const schema = yup.object({
  name: yup
    .string()
    .max(255, "عنوان الملف طويل جداً")
    .trim()
    .required("عنوان الملف مطلوب"),
  // only used to share the file with its members, it's not sent
  department_id: yup
    .number()
    .typeError("يجب اختيار الإدارة التابعة")
    .required("يجب اختيار الإدارة التابعة"),
  ...participantsSchema(FILE_PERMISSIONS),
  file: yup
    .mixed<File>()
    .test("file_format", "صيغة الملف غير مدعومة", (value: any) => {
      if (value?.id) return true;
      return value && SUPPORTED_FORMATS.includes(value.type);
    })
    .required("الملف مطلوب"),
});

type FileFormValues = yup.InferType<typeof schema>;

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
      reset({
        department_id: departmentId ?? undefined,
        department_permission: "all",
        participants: [],
      });
  }, [open, departmentId, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: FileFormValues) => {
      const { name, file } = data;
      const formData = new FormData();

      appendFormData(formData, "files", [
        {
          file,
          name,
          participants: await mergeParticipants(queryClient, data),
        },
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
        toast.error({ msg: data?.message || DEFAULT_ERROR_MESSAGE });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: getErrorMessage(err) });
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
            ]}
          />

          <FolderParticipants permissions={FILE_PERMISSIONS} departmentRequired />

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
