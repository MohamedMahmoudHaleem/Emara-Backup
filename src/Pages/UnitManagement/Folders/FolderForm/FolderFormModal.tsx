import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import {
  createFolderService,
  editFolderService,
  showFolderService,
} from "@/services/folders";
import { TObject } from "@/utils/connection/network";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { FOLDER_PERMISSIONS, INode, TFolderPermission } from "../folder.type";
import FolderParticipants from "./FolderParticipants";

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
  participants: yup
    .array(
      yup.object({
        user_id: yup
          .number()
          .typeError("يجب اختيار المشارك")
          .required("يجب اختيار المشارك"),
        permission: yup
          .mixed<TFolderPermission>()
          .oneOf(
            FOLDER_PERMISSIONS.map(({ value }) => value),
            "يجب اختيار الصلاحية",
          )
          .required("يجب اختيار الصلاحية"),
      }),
    )
    .optional(),
});

type FolderFormValues = yup.InferType<typeof schema>;

type TSelectOption = { label: string; value: number };

type Props = {
  open: boolean;
  onClose: () => void;
  /** edit mode */
  folderId?: number;
  /** subfolder create mode */
  parentId?: number;
  /** the parent folder department, used for subfolders */
  departmentId?: number | null;
};

export default function FolderFormModal({
  open,
  onClose,
  folderId,
  parentId,
  departmentId,
}: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const isEdit = !!folderId;
  const isSubfolder = !isEdit && !!parentId;
  const isRoot = !isEdit && !parentId;
  // subfolders inherit the parent department when it's known
  const hideDepartment = isSubfolder && !!departmentId;

  const methods = useForm({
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
    enabled: open && !hideDepartment,
  });

  // fill the form with the folder in edit mode, and clear it in create mode
  useEffect(() => {
    if (!open) return;

    if (!isEdit) {
      reset({ department_id: departmentId ?? undefined, participants: [] });
      return;
    }

    if (!folder) return;

    reset({
      name: folder.name,
      department_id: folder.department_id ?? undefined,
    });
  }, [open, isEdit, folder, departmentId, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: ({ name, department_id, participants }: FolderFormValues) => {
      const sendData: TObject = isEdit
        ? { name, department_id }
        : {
            name,
            department_id,
            parent_id: parentId ?? null,
            ...(isRoot && { participants: participants ?? [] }),
          };

      return folderId
        ? editFolderService({ sendData, id: folderId })
        : createFolderService({ sendData });
    },
    onSuccess: (data: any) => {
      // create responds with 201
      if (data?.success || [200, 201].includes(data?.code)) {
        queryClient.invalidateQueries({ queryKey: ["get-folders"] });
        queryClient.invalidateQueries({ queryKey: ["get-folder-children"] });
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

  const inputs: IFormInput[] = [
    {
      type: "text",
      name: "name",
      label: "عنوان المجلد",
      placeholder: "أدخل عنوان المجلد",
      required: true,
    },
    ...(hideDepartment
      ? []
      : [
          {
            type: "select" as const,
            name: "department_id",
            label: "الإدارة التابعة",
            placeholder: "حدّد الإدارة التابعة",
            options: departmentsOptions ?? [],
            required: true,
          },
        ]),
  ];

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      isLoading={isFetching}
      title={
        isEdit
          ? "تعديل المجلد"
          : isSubfolder
            ? "إضافة مجلد فرعي"
            : "إضافة مجلد جديد"
      }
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
          <DynamicForm inputs={inputs} />

          {isRoot && <FolderParticipants />}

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
