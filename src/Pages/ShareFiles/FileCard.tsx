import { Avatar, Box, styled, Typography } from "@mui/material";
import SettingsButton from "../../Components/SettingsButton";
import { SvgColor } from "../../Components/SvgColor/SvgColor";

const AttendingBox = styled(Box)(() => ({
  display: "flex",
  alignItems: "center",
  borderRadius: 4,
  padding: "0px 8px",
  gap: "5px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

export default function FileCard() {
  return (
    <Box sx={{ borderRadius: "16px", p: 2, backgroundColor: "bg.secondary" }}>
      <Box
        display={"flex"}
        alignItems={"center"}
        justifyContent={"space-between"}
      >
        <Box
          sx={{
            width: "48px",
            height: "48px",
            backgroundColor: "background.paper",
            borderRadius: "50%",
            display: "grid",
            placeItems: "center",
            mb: 3,
          }}
        >
          <img src="/assets/images/icons/drive.svg" alt="" />
        </Box>

        <SettingsButton
          menuItems={[
            {
              label: "حذف الملف",
              icon: "/assets/images/icons/delete.svg",
              color: "#B54708",
            },
          ]}
        />
      </Box>

      <Typography fontWeight={700} variant="h6" mb={1}>
        تقرير الأداء السنوي
      </Typography>
      <Typography>
        هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة
      </Typography>
      <Box sx={{ display: "flex", my: 3 }}>
        <Typography
          sx={{ backgroundColor: "#EFF8FF", px: 2, borderRadius: "9999px" }}
          color="#1849A9"
          fontWeight={500}
        >
          4.0 MB
        </Typography>
      </Box>

      <Box mb={1} sx={{ display: "flex", alignItems: "center" }}>
        <Avatar
          src={"/assets/images/Image.svg"}
          alt={"خالد الشمري"}
          style={{ width: 32, height: 32 }}
        >
          {"خالد الشمري"?.charAt(0)?.toUpperCase()}
        </Avatar>
        <Typography fontWeight={700} variant="caption" mr={1}>
          خالد الشمري
        </Typography>
      </Box>

      <AttendingBox>
        <SvgColor src={`/assets/images/icons/calendar.svg`} width={14} />
        <Typography fontWeight={500} variant="caption">
          10 أكتوبر، 2025
        </Typography>
      </AttendingBox>
    </Box>
  );
}
