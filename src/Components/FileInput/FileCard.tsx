import { IAttachment } from "@/types/attachment.type";
import { Box, IconButton, Typography } from "@mui/material";
import { SvgColor } from "../SvgColor";
import { useMutation } from "@tanstack/react-query";
import { downloadFile } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import { downloadAttachmentService } from "@/services/attachment";

type Props = {
  file: IAttachment | File;
  readOnly?: boolean;
  onDelete?: () => void;
};

function isIAttachment(file: IAttachment | File): file is IAttachment {
  return "file_name" in file;
}

export default function FileCard({ file, readOnly, onDelete }: Props) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      isIAttachment(file) &&
      (await downloadFile({
        service: () => downloadAttachmentService({ id: file?.id }),
        name: file.file_name,
      })),
    onSuccess: () => {
      toast.success({
        title: "تحميل النموذج",
        msg: "تم تحميل النموذج بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <Box
      sx={{
        backgroundColor: "#F9FAFB",
        borderRadius: "16px",
        m: 2,
        p: 2,
        width: "274px",
      }}
    >
      <img width={242} src="/assets/images/icons/doc-preview.svg" />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mt: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1,
          }}
        >
          <SvgColor src="/assets/images/icons/file.svg" color="black" />
          <Typography
            sx={{
              WebkitLineClamp: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              wordBreak: "break-word",
              whiteSpace: "pre-line",
              width: 1,
              flexGrow: 1,
            }}
          >
            {file instanceof File ? file?.name : file?.file_name}
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 0.5,
          }}
        >
          {!(file instanceof File) && file?.id && (
            <IconButton
              size="small"
              sx={{ p: "6px" }}
              onClick={() => window.open(file?.url)}
            >
              <SvgColor
                width={18}
                src="/assets/images/icons/eye.svg"
                color="black"
              />
            </IconButton>
          )}

          {!(file instanceof File) && file?.id && (
            <IconButton
              loading={isPending}
              size="small"
              sx={{ p: "6px" }}
              onClick={() => mutate()}
            >
              <SvgColor
                width={13}
                src="/assets/images/icons/download.svg"
                color="black"
              />
            </IconButton>
          )}

          {!readOnly && onDelete && (
            <IconButton size="small" sx={{ p: "6px" }} onClick={onDelete}>
              <SvgColor
                width={20}
                src="/assets/images/icons/delete.svg"
                color="red"
              />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}
