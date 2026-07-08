import { getMenuProfileService } from "@/services/profile";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Box, Divider, styled, Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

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
  borderRadius: 4,
  padding: "4px 12px",
  gap: "8px",
  width: "fit-content",
  border: "1px solid #E5E7EB",
}));

const formattedDate = new Intl.DateTimeFormat("ar-SA", {
  day: "numeric",
  month: "long",
  year: "numeric",
})
  .format(new Date())
  .replace("، ", "،");

const day = new Intl.DateTimeFormat("ar-EG", {
  weekday: "long",
}).format(new Date());

const getHour = () => {
  const date = new Date();

  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");

  const period = hours < 12 ? "صباحاً" : "مساءً";

  hours = hours % 12 || 12;

  return `${hours < 10 ? "0" : ""}${hours}:${minutes} ${period}`;
};

const attendingDate = [
  {
    icon: "calendar.svg",
    day: day,
    date: formattedDate,
  },
  {
    icon: "clock.svg",
    text: "الساعة",
    time: getHour(),
    timing: "بتوقيت السعوديه",
  },
];

export default function WelcomeHeader() {
  const { data: profile } = useQuery<{
    id: number;
    name: string;
    job_title: string;
    avatar: { url: string };
  }>({
    queryKey: ["get-menu-profile"],
    queryFn: getMenuProfileService,
  });

  return (
    <>
      <Typography variant="subtitle2" sx={{ mb: 3, color: "#384250" }}>
        الرئيسية
      </Typography>

      <Typography sx={{ color: "#384250", mb: 3 }}>
        اهلا بعودتك 👋,{" "}
        <Typography component="span" color="#161616" fontWeight={700}>
          {profile?.name ?? ""}
        </Typography>
      </Typography>

      <ContainerBox>
        {attendingDate.map((item, index) => (
          <AttendingBox key={index}>
            <SvgColor
              src={`/assets/images/icons/${item.icon}`}
              width={18}
              color="#161616"
            />
            {item?.text && (
              <Typography fontWeight={700} sx={{ color: "#1f2a37" }}>
                {item.text}
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{ mx: 1, bgcolor: "#384250" }}
                />
              </Typography>
            )}
            {item?.day && (
              <Typography sx={{ color: "#1f2a37", fontWeight: 500 }}>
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
              <Typography sx={{ color: "#1f2a37" }}>{item.date}</Typography>
            )}
            {item?.time && (
              <Typography sx={{ color: "#1f2a37" }}>{item.time}</Typography>
            )}
            {item?.timing && (
              <Typography sx={{ color: "#1f2a37" }}>{item.timing}</Typography>
            )}
          </AttendingBox>
        ))}
      </ContainerBox>
    </>
  );
}
