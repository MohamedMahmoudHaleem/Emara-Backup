import StatusChip from "@/Components/StatusChip";
import { SvgColor } from "@/Components/SvgColor";
import { downloadAttachmentService } from "@/services/attachment";
import { downloadFile } from "@/services/downloadFile";
import useToaster from "@/utils/hooks/useSnackbar";
import { Box, Button, Typography } from "@mui/material";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IEmirateModel } from "../emirateModel.type";
import { formatLocalDate } from "@/utils/helpers/formatLocalDate";

type Props = { model: IEmirateModel };

export default function ModelCard({ model }: Props) {
  const toast = useToaster();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: async () =>
      await downloadFile({
        service: () => downloadAttachmentService({ id: model?.attachment?.id }),
        name: model?.attachment?.file_name,
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["get-emirate-models"] });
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
        bgcolor: "#F3F4F6",
        p: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "1.2rem",
        borderRadius: "16px",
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
            borderRadius: "50%",
            backgroundColor: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxSizing: "content-box",
          }}
        >
          <SvgColor
            color="#067647"
            width={24}
            src="/assets/images/icons/document.svg"
          />
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: ".5rem",
        }}
      >
        <Typography
          sx={{
            color: "#1F2A37",
            fontSize: "18px",
            fontWeight: "700",
          }}
        >
          {model.title}
        </Typography>
        <Typography
          sx={{
            color: "#1F2A37",
            fontSize: "16px",
            fontWeight: "400",
          }}
        >
          {model.description}
        </Typography>
      </Box>
      <Box sx={{ display: "flex", gap: ".5rem" }}>
        <StatusChip status="urgent" text={model?.department?.name} />
      </Box>

      <Box sx={{ display: "flex", gap: ".3rem" }}>
        <Typography
          sx={{
            fontSize: "12px",
            color: "#1F2A37",
            fontWeight: "400",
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
          {formatLocalDate(model.updated_at)}
        </Typography>
        {model.is_most_used && (
          <Typography
            sx={{
              fontSize: "12px",
              color: "#93370D",
              fontWeight: "400",
              display: "flex",
              alignItems: "center",
              gap: ".2rem",
              mt: ".4rem",
              border: "1px solid #FEDF89",
              borderRadius: "4px",
              p: "2px 4px",
              backgroundColor: "#FFFAEB",
            }}
          >
            <SvgColor
              color="#93370D"
              width={12}
              src="/assets/images/icons/Astar.svg"
            />
            الأكثر استخدامًا
          </Typography>
        )}
        <Typography
          sx={{
            fontSize: "12px",
            color: "#1F2A37",
            fontWeight: "400",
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
            width={12}
            src="/assets/images/icons/document.svg"
          />
          {model?.attachment?.extension}
        </Typography>
      </Box>

      <Button
        loading={isPending}
        style={{ width: "max-content" }}
        variant="contained"
        startIcon={
          <SvgColor width={20} src="/assets/images/icons/download.svg" />
        }
        onClick={() => mutate()}
      >
        تحميل النموذج
      </Button>
    </Box>
  );
}
