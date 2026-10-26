import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import {
  createFolderService,
  editFolderService,
  showNodeService,
} from "@/services/folders";
import { TObject } from "@/utils/connection/network";
import {
  DEFAULT_ERROR_MESSAGE,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import { FOLDER_PERMISSIONS, INode } from "../folder.type";
import FolderParticipants from "./FolderParticipants";
import { mergeParticipants, participantsSchema } from "./participants.utils";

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
  ...participantsSchema(FOLDER_PERMISSIONS),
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
  // subfolders inherit the parent department when it's known,
  // and new folders pick it within the participants section
  const hideDepartment = (isSubfolder && !!departmentId) || isRoot;

  const methods = useForm({
    resolver: yupResolver(schema),
    context: { withParticipants: isRoot },
  });
  const { handleSubmit, reset, setError } = methods;

  const { data: folder, isFetching } = useQuery<INode>({
    // the folder can't be edited without fetching it, e.g. no permission on it
    queryFn: () =>
      showNodeService({ id: folderId as number }).catch((err) => {
        toast.error({ msg: getErrorMessage(err) });
        onClose();
        throw err;
      }),
    queryKey: ["show-folder", folderId],
    enabled: open && isEdit,
    retry: false,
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
      reset({
        department_id: departmentId ?? undefined,
        department_permission: "all",
        participants: [],
      });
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
    mutationFn: async (data: FolderFormValues) => {
      const { name, department_id } = data;
      const sendData: TObject = isEdit
        ? { name, department_id }
        : {
            name,
            department_id,
            parent_id: parentId ?? null,
            ...(isRoot && {
              participants: await mergeParticipants(queryClient, data),
            }),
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
        toast.error({ msg: data?.message || DEFAULT_ERROR_MESSAGE });
      }
    },
    onError: (err: any) => {
      handleFormErrors(err, setError);
      toast.error({ msg: getErrorMessage(err) });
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
          src="/assets/images/icons/folder.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm inputs={inputs} />

          {isRoot && <FolderParticipants departmentRequired />}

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
