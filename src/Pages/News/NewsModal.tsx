import { Box, Typography } from "@mui/material";
import CustomModal from "../../Components/CustomModal";
import Markdown from "../../Components/MarkDown/Markdown";
import { SvgColor } from "../../Components/SvgColor";

type Props = {
  open?: {
    featured_image: { url: string };
    title: string;
    content: string;
    published_at: { string: string };
  };
  onClose: () => void;
};

export default function NewsModal({ open, onClose }: Props) {
  return (
    <CustomModal
      open={!!open}
      onClose={onClose}
      title="عرض تفاصيل الخبر"
      icon={<img src={"/assets/images/icons/mail.svg"} alt="" />}
    >
      <img
        src={open?.featured_image?.url}
        style={{ borderRadius: "16px", width: "100%" }}
        alt=""
      />
      <Typography variant="h6" fontWeight={700}>
        {open?.title}
      </Typography>

      <Box display="flex" alignItems="center" gap={0.5} mt={1}>
        <SvgColor
          width={20}
          color="#6C737F"
          src="/assets/images/icons/calendar.svg"
        />
        <Typography color="text.secondary" variant="body2">
          {open?.published_at?.string}
        </Typography>
      </Box>

      <Typography mt={2}>
        <Markdown value={open?.content || ""} />
      </Typography>
    </CustomModal>
  );
}
