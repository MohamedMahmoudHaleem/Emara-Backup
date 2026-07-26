import CustomCard from "@Components/CustomCard";
import { Grid } from "@mui/material";

const cardData = [
  // {
  //   id: "leave_balances",
  //   icon: "airplane.svg",
  //   text: "رصيد الإجازات",
  // },
  // {
  //   id: "leave_requests",
  //   icon: "files.svg",
  //   text: "طلبات الإجازات",
  // },
  {
    id: "upcoming_meetings",
    icon: "calendar.svg",
    text: "اجتماعات قادمة",
    iconColor: "#B54708",
    iconBgColor: "#FFFAEB",
  },
  {
    id: "tasks",
    icon: "list.svg",
    text: "المهام",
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
