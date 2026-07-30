import CustomCard from "@Components/CustomCard";
import { Grid } from "@mui/material";

const cardData = [
  {
    id: "total_requests",
    icon: "note.svg",
    text: "الطلبات",
    iconColor: "#175cd3",
    iconBgColor: "#EFF8FF",
  },
  {
    id: "upcoming_meetings",
    icon: "calendar.svg",
    text: "الاجتماعات القادمة",
    iconColor: "#B54708",
    iconBgColor: "#FFFAEB",
  },
  {
    id: "read_messages",
    icon: "card.svg",
    text: "الرسائل المقروءة",
    iconColor: "#067647",
    iconBgColor: "#ECFDF3",
  },
  {
    id: "tasks",
    icon: "list.svg",
    text: "المهام لم تُنفذ بعد",
    iconColor: "#161616",
    iconBgColor: "#F9FAFB",
  },
];

export default function DashboardSummary({
  counts,
  isLoading,
}: {
  counts?: Record<string, number>;
  isLoading?: boolean;
}) {
  console.log("====================================");
  console.log(counts);
  console.log("====================================");
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      {cardData.map(({ icon, text, id, ...item }) => (
        <Grid size={{ xs: 12, md: 6, lg: 3 }} key={id}>
          <CustomCard
            icon={`/assets/images/icons/${icon}`}
            title={text}
            count={counts?.[id]}
            isLoading={isLoading}
            {...item}
          />
        </Grid>
      ))}
    </Grid>
  );
}
