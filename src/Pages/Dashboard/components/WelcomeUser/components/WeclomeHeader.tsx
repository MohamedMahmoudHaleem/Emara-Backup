import { Box, Divider, styled, Typography } from "@mui/material";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";

const ContainerBox = styled(Box)(() => ({
  display: "flex",
  gap: "16px",
  alignItems: "center",
  justifyContent: "center",
  width: "fit-content",
}));

const AttendingBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: theme.palette.bg.secondary,
  borderRadius: 8,
  padding: "4px 12px",
  gap: "8px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

const attendingDate = [
  {
    icon: "calendar.svg",
    day: "الأحد",
    date: "5 اكتوبر،2025",
  },
  {
    icon: "clock.svg",
    text: "وقت الحضور",
    time: "10:00 صباحا",
    timing: "بتوقيت السعوديه",
  },
];

export default function WelcomeHeader() {
  return (
    <>
      <Typography variant="subtitle2" sx={{ mb: 3, color: "#384250" }}>
        الرئيسية
      </Typography>

      <Typography variant="subtitle1" sx={{ color: "#384250", mb: 3 }}>
        اهلا بعودتك 👋,{" "}
        <Typography component="span" fontWeight={700}>
          خالد الشمري
        </Typography>
      </Typography>

      <ContainerBox>
        {attendingDate.map((item, index) => (
          <AttendingBox key={index}>
            <SvgColor src={`/assets/images/icons/${item.icon}`} width={22} />
            {item?.text && (
              <Typography
                fontWeight={700}
                variant="subtitle1"
                sx={{ color: "#384250" }}
              >
                {item.text}
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ mx: 1, bgcolor: "#384250" }}
                />
              </Typography>
            )}
            {item?.day && (
              <Typography
                variant="subtitle1"
                sx={{ color: "#384250", fontWeight: 500 }}
              >
                {item.day}
              </Typography>
            )}
            <Divider
              orientation="vertical"
              variant="middle"
              flexItem
              sx={{ backgroundColor: "black" }}
            />

            {item?.date && (
              <Typography variant="subtitle2" sx={{ color: "#384250" }}>
                {item.date}
              </Typography>
            )}
            {item?.time && (
              <Typography variant="subtitle2" sx={{ color: "#384250" }}>
                {item.time}
              </Typography>
            )}
            {item?.timing && (
              <Typography variant="subtitle2" sx={{ color: "#384250" }}>
                {item.timing}
              </Typography>
            )}
          </AttendingBox>
        ))}
      </ContainerBox>
    </>
  );
}
