import LineChartWithGradientArea from "@/Components/Charts/LineChartWithGradientArea";
import ChartTitle from "@/Components/ChartTitle";
import { getDeputyGovernorMeetingsCompletedChartService } from "@/services/deputyGovernorMeetings/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function CompletedRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getDeputyGovernorMeetingsCompletedChartService({ period }),
    queryKey: ["charts", "deputy-governor-meetings", "completed-requests", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title="إنجاز الطلبات" period={period} setPeriod={setPeriod} />

      <LineChartWithGradientArea data={data} isPending={isPending} />
    </Box>
  );
}
