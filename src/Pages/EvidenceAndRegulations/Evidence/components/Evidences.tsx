import { Box, Grid, Typography } from "@mui/material";
import TableTopBar from "../../../../Components/CustomTable/TableTopBar";
import { GuidelineCard } from "./GuidelineCard";

type Props = {
  items: any[];
  isLoading: boolean;
  onDownload: (id: number) => void;
};

export default function Evidences({ items, isLoading, onDownload }: Props) {
  const cards = items;

  return (
    <Box>
      <TableTopBar title="النماذج" hasSearch filters />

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
              لا توجد أدلة
            </Typography>
          </Grid>
        ) : (
          cards.map((item: any) => (
            <GuidelineCard
              key={item.id}
              item={item}
              isDownloadable={item.actions?.is_downloadable}
              onDownload={onDownload}
            />
          ))
        )}
      </Grid>
    </Box>
  );
}
