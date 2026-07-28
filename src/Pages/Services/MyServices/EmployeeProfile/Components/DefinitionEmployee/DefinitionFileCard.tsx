import { SvgColor } from "@/Components/SvgColor";
import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import { IAttachment } from "@/types/attachment.type";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, IconButton, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

type Props = {
  file: IAttachment;
};

export default function DefinitionFileCard({ file }: Props) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => downloadAttachmentService({ id: file?.id }),
        name: file.file_name,
      }),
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
        borderRadius: "16px",
        p: 2,
        width: 1,
      }}
    >
      <Box
        sx={{
          display: "grid",
          placeItems: "center",
          backgroundColor: "#fff",
          width: "48px",
          height: "48px",
          borderRadius: "50%",
          mb: 3,
        }}
      >
        <SvgColor
          src="/assets/images/icons/file.svg"
          width={24}
          color="#067647"
        />
      </Box>

      <Typography variant="h6" fontWeight={700}>
        {file instanceof File ? file?.name : file?.file_name}
      </Typography>

      {file?.extension && (
        <Box>
          <Typography
            sx={{
              fontSize: "12px",
              color: "#1F2A37",
              display: "flex",
              alignItems: "center",
              gap: 0.5,
              border: "solid 1px #E5E7EB",
              borderRadius: "4px",
              px: 1,
              py: 0.5,
              textTransform: "uppercase",
              backgroundColor: "#F9FAFB",
              width: "fit-content",
              my: 3,
            }}
            fontWeight={500}
          >
            <SvgColor
              color="#161616"
              width={14}
              src="/assets/images/icons/document.svg"
            />
            {file?.extension}
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 0.5,
        }}
      >
        {!(file instanceof File) && file?.id && (
          <IconButton
            size="small"
            sx={{ width: 40, height: 20 }}
            onClick={() => window.open(file?.url)}
          >
            <SvgColor
              width={24}
              src="/assets/images/icons/eye.svg"
              color="#161616"
            />
          </IconButton>
        )}

        {!(file instanceof File) && file?.id && (
          <IconButton
            loading={isPending}
            size="small"
            sx={{ width: 40, height: 20 }}
            onClick={() => mutate()}
          >
            <SvgColor
              width={24}
              src="/assets/images/icons/download-file.svg"
              color="#161616"
            />
          </IconButton>
        )}
      </Box>
    </Box>
  );
}
