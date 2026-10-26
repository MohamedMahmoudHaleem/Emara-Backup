import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor";
import { getNodePermissionsService, shareNodeService } from "@/services/folders";
import {
  DEFAULT_ERROR_MESSAGE,
  getErrorMessage,
} from "@/utils/helpers/getErrorMessage";
import { handleFormErrors } from "@/utils/helpers/handleFormErrors";
import useToaster from "@/utils/hooks/useSnackbar";
import { yupResolver } from "@hookform/resolvers/yup";
import { Box, Button, Typography } from "@mui/material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import * as yup from "yup";
import {
  FILE_PERMISSIONS,
  FOLDER_PERMISSIONS,
  INode,
  INodePermission,
} from "../folder.type";
import FolderParticipants from "../FolderForm/FolderParticipants";
import {
  mergeParticipants,
  participantsSchema,
} from "../FolderForm/participants.utils";

const schema = yup.object({
  // optional, shares the node with all its members, it's not sent
  department_id: yup
    .number()
    .transform((value, original) => (original === "" ? undefined : value))
    .typeError("يجب اختيار الإدارة"),
  // FILE_PERMISSIONS covers the folders ones too
  ...participantsSchema(FILE_PERMISSIONS),
});

type ShareFormValues = yup.InferType<typeof schema>;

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
    // the node can't be shared without its participants, e.g. no permission on it
    queryFn: () =>
      getNodePermissionsService({ id: node?.id as number }).catch((err) => {
        toast.error({ msg: getErrorMessage(err) });
        onClose();
        throw err;
      }),
    enabled: open && !!node?.id,
    retry: false,
  });

  // the current participants are the rows, so they can be edited or removed
  useEffect(() => {
    if (!open || !permissions) return;

    reset({
      department_id: undefined,
      department_permission: "all",
      participants: permissions.map(({ user_id, permission }) => ({
        user_id,
        permission: permission?.value,
      })),
    });
  }, [open, permissions, reset]);

  const onSubmit = handleSubmit((data) => {
    mutate(data);
  });

  const { mutate, isPending } = useMutation({
    mutationFn: async (data: ShareFormValues) =>
      shareNodeService({
        id: node?.id as number,
        sendData: { participants: await mergeParticipants(queryClient, data) },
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
          <FolderParticipants
            permissions={isFolder ? FOLDER_PERMISSIONS : FILE_PERMISSIONS}
            departmentLabel="مشاركة مع إدارة"
            fallbackDepartmentId={node?.department_id}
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
