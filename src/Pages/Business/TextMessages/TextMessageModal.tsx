import { Box, Typography } from "@mui/material";
import CustomModal from "../../../Components/CustomModal";
import { SvgColor } from "../../../Components/SvgColor/SvgColor";
import TitleChip from "../../../Components/TitleChip";

type Props = { open: boolean; onClose: () => void };

export default function TextMessageModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={open}
      onClose={onClose}
      title="عرض تفاصيل الرسالة"
      icon={<SvgColor src="/assets/images/icons/mail.svg" color="#067647" />}
    >
      <img src="" style={{ borderRadius: "16px", width: "100%" }} alt="" />
      <Box sx={{ display: "flex", flexDirection: "column", m: 2 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          تذكير بموعد الاجتماع الشهري
        </Typography>

        <TitleChip
          color="#1849A9"
          title="الموارد البشريه"
          backgroundColor="#EFF8FF"
        />
        <Box
          sx={{
            display: "flex",
            justifyContent: "start",
            alignItems: "center",
            gap: 2,
            color: "#6C737F",
          }}
        >
          <Box
            mt={2}
            sx={{
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
              gap: 1,
              color: "#6C737F",
            }}
          >
            <SvgColor src="/assets/images/icons/calendar.svg" />
            <Typography variant="button" fontWeight={400} color="">
              10 يوليو , 2022
            </Typography>
          </Box>
          <Box
            mt={2}
            sx={{
              display: "flex",
              justifyContent: "start",
              alignItems: "center",
              gap: 1,
              color: "#6C737F",
            }}
          >
            <SvgColor src="/assets/images/icons/timing.svg" />
            <Typography variant="button" fontWeight={400} color="">
              11:00AM
            </Typography>
          </Box>
        </Box>
      </Box>
      <Typography m={2}>
        هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا
        النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو العديد من
        النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق لقد تم
        توليد هذا النص من مولد النص العربى، حيث يمكنك أن تولد مثل هذا النص أو
        العديد من النصوص الأخرى إضافة إلى زيادة عدد الحروف التى يولدها التطبيق
      </Typography>
    </CustomModal>
  );
}
