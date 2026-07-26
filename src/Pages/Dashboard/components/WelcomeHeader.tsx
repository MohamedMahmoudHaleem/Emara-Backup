import { getMenuProfileService } from "@/services/profile";
import { Typography } from "@mui/material";
import { useQuery } from "@tanstack/react-query";

const formattedDate = new Intl.DateTimeFormat("ar-SA", {
  day: "numeric",
  month: "long",
}).format(new Date());

const year = new Intl.DateTimeFormat("ar-SA", {
  year: "numeric",
}).format(new Date());

const day = new Intl.DateTimeFormat("ar-EG", {
  weekday: "long",
}).format(new Date());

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
      <Typography sx={{ mb: 1 }} fontWeight={700} fontSize="20px">
        اهلا بعودتك 👋، {profile?.name ?? ""}
      </Typography>

      <Typography sx={{ color: "#384250" }}>
        {day} - {formattedDate}، {year}
      </Typography>
    </>
  );
}
