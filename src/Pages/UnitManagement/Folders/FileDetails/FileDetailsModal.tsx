import CustomModal from "@/Components/CustomModal";
import DynamicForm from "@/Components/DynamicForm/DynamicForm";
import { IFormInput } from "@/Components/DynamicForm/formInput.type";
import { SvgColor } from "@/Components/SvgColor";
import { showNodeService } from "@/services/folders";
import { getErrorMessage } from "@/utils/helpers/getErrorMessage";
import useToaster from "@/utils/hooks/useSnackbar";
import { Avatar, Box, Button, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import useDownloadNode from "../components/useDownloadNode";
import { INode } from "../folder.type";

const halfSize = { xs: 12, md: 6 };

const detailsInputs: IFormInput[] = [
  { type: "text", name: "name", label: "اسم الملف" },
  { type: "text", name: "description", label: "الوصف", rows: 2 },
  { type: "text", name: "extension", label: "صيغة الملف", size: halfSize },
  { type: "text", name: "size", label: "حجم الملف", size: halfSize },
  { type: "text", name: "department", label: "الإدارة", size: halfSize },
  { type: "text", name: "permission", label: "صلاحيتي", size: halfSize },
  { type: "text", name: "created_at", label: "تاريخ الإضافة", size: halfSize },
  { type: "text", name: "updated_at", label: "آخر تحديث", size: halfSize },
];

const getDetailsValues = (file?: INode) => ({
  name: file?.name ?? "",
  description: file?.description || "-",
  extension: file?.extension?.toUpperCase() || "-",
  size: file?.size?.human ?? "-",
  department: file?.department_name || "-",
  permission: file?.my_permission?.label ?? "-",
  created_at: file?.created_at?.string ?? "-",
  updated_at: file?.updated_at?.string ?? "-",
});

type Props = {
  open: boolean;
  onClose: () => void;
  fileId?: number;
};

export default function FileDetailsModal({ open, onClose, fileId }: Props) {
  const toast = useToaster();

  const { data: file, isFetching } = useQuery<INode>({
    queryKey: ["show-node", fileId],
    // e.g. no permission on the file
    queryFn: () =>
      showNodeService({ id: fileId as number }).catch((err) => {
        toast.error({ msg: getErrorMessage(err) });
        onClose();
        throw err;
      }),
    enabled: open && !!fileId,
    retry: false,
  });

  const { download, isDownloading } = useDownloadNode(file);

  const methods = useForm({
    disabled: true,
    defaultValues: getDetailsValues(),
  });
  const { reset } = methods;

  useEffect(() => {
    if (file) reset(getDetailsValues(file));
  }, [file, reset]);

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      isLoading={isFetching}
      title="تفاصيل الملف"
      icon={
        <SvgColor
          width={20}
          src="/assets/images/icons/file.svg"
          color="#067647"
        />
      }
    >
      <FormProvider {...methods}>
        <form>
          <DynamicForm inputs={detailsInputs} />
        </form>
      </FormProvider>

      {file?.owner && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" color="text.primary" sx={{ mb: 1 }}>
            المالك
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Avatar
              src={file.owner.avatar?.url}
              alt={file.owner.name}
              sx={{ width: 32, height: 32 }}
            />
            <Typography fontWeight={500}>{file.owner.name}</Typography>
          </Box>
        </Box>
      )}

      <Box style={{ display: "flex", gap: "1rem", marginTop: "2rem" }}>
        {file?.abilities?.download && (
          <Button
            variant="contained"
            fullWidth
            loading={isDownloading}
            onClick={download}
            startIcon={
              <SvgColor width={20} src="/assets/images/icons/download.svg" />
            }
          >
            تحميل
          </Button>
        )}
        <Button
          disabled={isDownloading}
          onClick={onClose}
          variant="outlined"
          fullWidth
        >
          إغلاق
        </Button>
      </Box>
    </CustomModal>
  );
}
