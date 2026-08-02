import LineChartWithTiles from "@/Components/Charts/LineChartWithTiles";
import ChartTitle from "@/Components/ChartTitle";
import { getGuidelinesFrequentlyChartService } from "@/services/regulations/guidelines/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function FrequentlyRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getGuidelinesFrequentlyChartService({ period }),
    queryKey: ["charts", "regulations-guidelines", "frequently-requests", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="الملفات الأكثر استخدامًا"
        period={period}
        setPeriod={setPeriod}
      />
      <LineChartWithTiles data={data} isPending={isPending} period={period} />
    </Box>
  );
}
