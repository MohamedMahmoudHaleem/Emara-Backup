import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";
import useToaster from "@/utils/hooks/useSnackbar";
import { SvgColor } from "@Components/SvgColor";
import { Box, Button, Grid, Typography } from "@mui/material";
import { useMutation } from "@tanstack/react-query";

type Props = {
  item: any;
};

export function PolicyCard({ item }: Props) {
  const toast = useToaster();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => downloadAttachmentService({ id: item?.file?.id }),
        name: item?.file?.file_name,
      }),
    onSuccess: () => {
      toast.success({
        title: "تحميل السياسة",
        msg: "تم تحميل السياسة بنجاح",
      });
    },
    onError: (error) => {
      console.error(error);
      toast.error({ msg: "حدث خطأ غير متوقع" });
    },
  });

  return (
    <Grid size={{ xs: 12, md: 6, lg: 4 }}>
      <Box
        sx={{
          bgcolor: "#F3F4F6",
          p: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "1.2rem",
          borderRadius: "16px",
          height: 1,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "9999px",
              backgroundColor: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxSizing: "content-box",
            }}
          >
            <SvgColor
              color="#067647"
              width={22}
              src="/assets/images/icons/news.svg"
            />
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: ".5rem",
            flexGrow: 1,
          }}
        >
          <Typography
            sx={{
              color: "#1F2A37",
              fontSize: "18px",
              fontWeight: "700",
              flexGrow: 1,
            }}
          >
            {item.title}
          </Typography>

          {item.department?.name && (
            <Typography
              sx={{ color: "#1F2A37", fontSize: "14px", fontWeight: "400" }}
            >
              {item.department?.name}
            </Typography>
          )}
        </Box>

        <Box sx={{ display: "flex", gap: ".3rem" }}>
          <Typography
            sx={{
              fontSize: "12px",
              color: "#1F2A37",
              fontWeight: "500",
              display: "flex",
              alignItems: "center",
              gap: ".2rem",
              mt: ".4rem",
              border: "solid 1px #E5E7EB",
              borderRadius: "4px",
               p: "2px 4px",
               backgroundColor: "#F9FAFB",
             }}
           >
             <SvgColor
               color="#000"
               width={12}
               src="/assets/images/icons/calendar.svg"
             />
             {formatLocalDate(item?.published_at)}
           </Typography>

           {item.is_most_used && (
            <Typography
              sx={{
                fontSize: "12px",
                color: "#1F2A37",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: ".2rem",
                mt: ".4rem",
                border: "solid 1px",
                borderRadius: "4px",
                p: "2px 4px",
                backgroundColor: `#FFFAEB`,
                borderColor: "#FEDF89",
              }}
            >
              <SvgColor
                color="#93370D"
                width={12}
                src="/assets/images/icons/Astar.svg"
              />
              <Typography fontWeight={500} variant="caption" color="#93370D">
                الأكثر استخدامًا
              </Typography>
            </Typography>
          )}

          {item?.file?.extension && (
            <Typography
              sx={{
                fontSize: "12px",
                color: "#1F2A37",
                fontWeight: "500",
                display: "flex",
                alignItems: "center",
                gap: ".2rem",
                mt: ".4rem",
                border: "solid 1px #E5E7EB",
                borderRadius: "4px",
                 p: "2px 4px",
                 backgroundColor: "#F9FAFB",
                 textTransform: "uppercase",
              }}
            >
              <SvgColor
                color="#000"
                width={14}
                src="/assets/images/icons/document.svg"
              />
              {item?.file?.extension}
            </Typography>
          )}
        </Box>

        <Button
          style={{ width: "max-content" }}
          variant="contained"
          startIcon={
            <SvgColor width={20} src="/assets/images/icons/download.svg" />
          }
          onClick={() => mutate()}
          loading={isPending}
        >
          تحميل السياسة
        </Button>
      </Box>
    </Grid>
  );
}
