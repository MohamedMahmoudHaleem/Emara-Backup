import LineChartWithGradientArea from "@/Components/Charts/LineChartWithGradientArea";
import ChartTitle from "@/Components/ChartTitle";
import { getCircularsCompletedChartService } from "@/services/regulations/circulars/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function CompletedRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getCircularsCompletedChartService({ period }),
    queryKey: ["charts", "regulations-circulars", "completed-requests", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title="إنجاز الطلبات" period={period} setPeriod={setPeriod} />

      <LineChartWithGradientArea data={data} isPending={isPending} />
    </Box>
  );
}
