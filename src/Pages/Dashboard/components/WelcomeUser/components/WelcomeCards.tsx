import { Grid } from "@mui/material";
import Cards from "../../../../../Components/ui/cards";

const cardData = [
  {
    id: 1,
    icon: "airplane.svg",
    counts: 14,
    text: "رصيد الإجازات",
  },
  {
    id: 2,
    icon: "files.svg",
    counts: 14,
    text: "طلبات الإجازات",
  },
  {
    id: 3,
    icon: "mail.svg",
    counts: 14,
    text: "مراسلات الواردة",
  },
  {
    id: 4,
    icon: "list.svg",
    counts: 7,
    text: "المهام",
  },
];

export default function WelcomeCards() {
  return (
    <Grid container spacing={3} sx={{ mt: 4, flexGrow: 1 }}>
      {cardData.map((item) => (
        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.id}>
          <Cards
            icon={`/assets/images/icons/${item.icon}`}
            title={item.text}
            count={item.counts}
          />
        </Grid>
      ))}
    </Grid>
  );
}
