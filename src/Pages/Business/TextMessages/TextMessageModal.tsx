import CustomModal from "@/Components/CustomModal";
import { SvgColor } from "@/Components/SvgColor/SvgColor";
import TitleChip from "@/Components/TitleChip";
import { Box, Typography } from "@mui/material";

type Props = {
  open: boolean;
  onClose: () => void;
  message: any; 
};

export default function TextMessageModal({ open, onClose, message }: Props) {
  if (!message) return null;

  const { title, sender_name, created_at, body } = message;

  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل الرسالة"
      icon={<SvgColor src="/assets/images/icons/mail.svg" color="#067647" />}
    >
      <Box sx={{ display: "flex", flexDirection: "column", m: 2 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          {title}
        </Typography>

        <TitleChip
          color="#1849A9"
          title={sender_name}
          backgroundColor="#EFF8FF"
        />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 3,
            color: "#6C737F",
            mt: 2,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <SvgColor src="/assets/images/icons/calendar.svg" />
            <Typography variant="button">
              {created_at?.date || "-"}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <SvgColor src="/assets/images/icons/timing.svg" />
            <Typography variant="button">
              {created_at?.time || "-"}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Typography
        m={2}
        sx={{
          whiteSpace: "pre-line",
          color: "#333",
          lineHeight: 1.8,
          fontSize: "0.95rem",
        }}
      >
        {body}
      </Typography>
    </CustomModal>
  );
}
