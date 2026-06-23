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
  },
  {
    id: "tasks",
    icon: "list.svg",
    text: "المهام",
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
      {cardData.map((item) => (
        <Grid size={{ xs: 12, md: 6, lg: 3 }} key={item.id}>
          <CustomCard
            icon={`/assets/images/icons/${item.icon}`}
            title={item.text}
            count={counts?.[item?.id]}
            isLoading={isLoading}
          />
        </Grid>
      ))}
    </Grid>
  );
}
