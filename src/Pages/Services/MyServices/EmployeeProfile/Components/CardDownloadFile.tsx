import { downloadAttachment } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Card, IconButton, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

interface CardDownloadFileProps {
  fileName: string;
  url: string;
}

export default function CardDownloadFile({
  fileName,
  url,
}: CardDownloadFileProps) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadAttachment({
        url: url,
        name: fileName,
      }),
    onSuccess: () => {
      toast.success({
        title: "تحميل النموذج",
        msg: "تم تحميل النموذج بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ ما" });
    },
  });

//   const handleDownload = async () => {
//     try {
//       const response = await fetch(url);
//       const blob = await response.blob();

//       const link = document.createElement("a");
//       link.href = URL.createObjectURL(blob);
//       link.download = fileName || "downloaded-file";
//       document.body.appendChild(link);
//       link.click();

//       link.remove();
//       URL.revokeObjectURL(link.href);
//     } catch (error) {
//       console.error("حدث خطأ أثناء التحميل:", error);
//     }
//   };

  return (
    <Card
      sx={{
        bgcolor: "bg.secondary",
        borderRadius: "8px",
        p: 2,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        border: "1px solid #E5E7EB",
        "&:hover": {
          bgcolor: "#F3F4F6",
          boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
        },
      }}
    >
      <img src={"/assets/images/icons/doc-preview.svg"} alt="PDF" />
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          mt: ".5rem",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: ".2rem",
          }}
        >
          <img
            src={"/assets/images/icons/document.svg"}
            alt="PDF"
            style={{ width: "16px", height: "16px" }}
          />
          <Typography
            component="h5"
            sx={{
              fontWeight: 600,
              fontSize: "16px",
              color: "#161616",
              m: 0,
            }}
          >
            {fileName}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", mt: 1 }}>
          {/* عرض الملف */}
          <IconButton
            size="small"
            sx={{ color: "#384250" }}
            onClick={() => window.open(url, "_blank")}
          >
            <img
              src={"/assets/images/icons/eye.svg"}
              alt="عرض"
              style={{ width: "16px", height: "16px" }}
            />
          </IconButton>

          <IconButton
            size="small"
            sx={{ color: "#384250" }}
            onClick={() => mutate()}
            loading={isPending}
          >
            <img
              src={"/assets/images/icons/download.svg"}
              alt="تحميل"
              style={{ width: "16px", height: "16px" }}
            />
          </IconButton>
        </Box>
      </Box>
    </Card>
  );
}
