import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { SvgColor } from "@/Components/SvgColor";
import { getDepartmentsOptionsService } from "@/services/department";
import { getNodePermissionsService, shareNodeService } from "@/services/folders";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import {
  FILE_PERMISSIONS,
  FOLDER_PERMISSIONS,
  INode,
  INodePermission,
  TFilePermission,
} from "../folder.type";
import FolderParticipants from "../FolderForm/FolderParticipants";

const schema = yup.object({
  // only used to load the participants, it's not sent
  department_id: yup.number().typeError("يجب اختيار الإدارة"),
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
    .default([]),
});

type ShareFormValues = yup.InferType<typeof schema>;

type TSelectOption = { label: string; value: number };

type Props = {
  open: boolean;
  onClose: () => void;
  node?: INode | null;
};

export default function ShareNodeModal({ open, onClose, node }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();
  const isFolder = node?.type?.value === "folder";

  const methods = useForm({
    resolver: yupResolver(schema),
  });
  const { handleSubmit, reset, setError } = methods;

  const { data: permissions, isFetching } = useQuery<INodePermission[]>({
    queryKey: ["get-node-permissions", node?.id],
    queryFn: () => getNodePermissionsService({ id: node?.id as number }),
    enabled: open && !!node?.id,
  });

  const { data: departmentsOptions } = useQuery<TSelectOption[]>({
    queryKey: ["get-departments-select-options"],
    queryFn: () => getDepartmentsOptionsService(),
    enabled: open,
  });

  // the current participants, so their rows keep a label even from other departments
  const knownUsers = useMemo(
    () =>
      permissions?.map(({ user, job_title }) => ({
        id: user.id,
        name: user.name,
        job_title,
      })) ?? [],
    [permissions],
  );

  // fill the rows with the current participants
  useEffect(() => {
    if (!open || !permissions) return;

    reset({
      department_id: node?.department_id ?? undefined,
      participants: permissions.map(({ user_id, permission }) => ({
        user_id,
        permission: permission?.value,
      })),
    });
  }, [open, permissions, node?.department_id, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: ({ participants }: ShareFormValues) =>
      shareNodeService({
        id: node?.id as number,
        sendData: { participants },
      }),
    onSuccess: (data: any) => {
      if (data?.success || [200, 201].includes(data?.code)) {
        queryClient.invalidateQueries({
          queryKey: ["get-node-permissions", node?.id],
        });
        queryClient.invalidateQueries({ queryKey: ["get-folder-children"] });
        queryClient.invalidateQueries({ queryKey: ["get-folders"] });

        toast.success({
          title: "تم الحفظ بنجاح!",
          msg: `تم تحديث المشاركين في ${isFolder ? "المجلد" : "الملف"}`,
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
    <CustomModal
      open={open}
      onClose={onClose}
      isLoading={isFetching}
      title={isFolder ? "مشاركة المجلد" : "مشاركة الملف"}
      underTitleContent={
        node?.name && (
          <Typography variant="body2" color="#6C737F">
            {node.name}
          </Typography>
        )
      }
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/sent.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form onSubmit={onSubmit}>
          <DynamicForm
            inputs={[
              {
                type: "select",
                name: "department_id",
                label: "الإدارة",
                placeholder: "حدّد الإدارة لإضافة موظفيها",
                options: departmentsOptions ?? [],
              },
            ]}
          />

          <FolderParticipants
            permissions={isFolder ? FOLDER_PERMISSIONS : FILE_PERMISSIONS}
            prefillSelected={false}
            knownUsers={knownUsers}
          />

          <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
            <Button
              loading={isPending}
              type="submit"
              variant="contained"
              fullWidth
            >
              حفظ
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
