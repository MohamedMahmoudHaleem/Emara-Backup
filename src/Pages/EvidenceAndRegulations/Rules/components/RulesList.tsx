import TableTopBar from "@/Components/CustomTable/TableTopBar";
import { Box, Grid, Typography } from "@mui/material";
import { RuleCard } from "./RuleCard";

type Props = {
  items: any[];
  isLoading: boolean;
};

export default function RulesList({ items, isLoading }: Props) {
  const cards = items;

  return (
    <Box>
      <TableTopBar title="القواعد" hasSearch filters={[]} />

      <Grid container spacing={3} sx={{ my: 4, flexGrow: 1 }}>
        {isLoading && cards.length === 0 ? (
          Array.from({ length: 6 }).map((_, idx) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={idx}>
              <Box sx={{ bgcolor: "#F9FAFB", p: "16px", height: 180 }} />
            </Grid>
          ))
        ) : cards.length === 0 ? (
          <Grid size={{ xs: 12 }}>
            <Typography sx={{ textAlign: "center", color: "#6C737F" }}>
              لا توجد قواعد
            </Typography>
          </Grid>
        ) : (
          cards.map((item: any) => <RuleCard key={item.id} item={item} />)
        )}
      </Grid>
    </Box>
  );
}
