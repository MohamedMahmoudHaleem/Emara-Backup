import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import { IAttachment } from "@/types/attachment.type";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, IconButton, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { SvgColor } from "../SvgColor";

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
        backgroundColor: "#F3F4F6",
        borderRadius: "4px",
        p: 1,
        width: 1,
        border: "1px solid #D2D6DB",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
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
          <SvgColor
            src="/assets/images/icons/file.svg"
            width={20}
            color="black"
          />

          <Typography
            variant="body2"
            fontWeight={500}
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
              sx={{ width: 20, height: 20 }}
              onClick={() => window.open(file?.url)}
            >
              <SvgColor
                width={16}
                src="/assets/images/icons/eye.svg"
                color="#161616"
              />
            </IconButton>
          )}

          {!(file instanceof File) && file?.id && (
            <IconButton
              loading={isPending}
              size="small"
              sx={{ width: 20, height: 20 }}
              onClick={() => mutate()}
            >
              <SvgColor
                width={16}
                src="/assets/images/icons/download-file.svg"
                color="#161616"
              />
            </IconButton>
          )}

          {!readOnly && onDelete && (
            <IconButton
              size="small"
              sx={{ width: 20, height: 20 }}
              onClick={onDelete}
            >
              <SvgColor
                width={16}
                src="/assets/images/icons/close.svg"
                color="#161616"
              />
            </IconButton>
          )}
        </Box>
      </Box>
    </Box>
  );
}
