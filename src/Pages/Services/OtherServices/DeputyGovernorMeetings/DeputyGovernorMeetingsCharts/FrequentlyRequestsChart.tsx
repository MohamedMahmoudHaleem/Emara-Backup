import SimpleBarChart from "@/Components/Charts/SimpleBarChart";
import ChartTitle from "@/Components/ChartTitle";
import { getDeputyGovernorMeetingsExecutedChartService } from "@/services/deputyGovernorMeetings/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function FrequentlyRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getDeputyGovernorMeetingsExecutedChartService({ period }),
    queryKey: [
      "charts",
      "deputy-governor-meetings",
      "executed-requests",
      period,
    ],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="الطلبات الأكثر طلبًا"
        period={period}
        setPeriod={setPeriod}
      />
      <SimpleBarChart data={data} isPending={isPending} period={period} />
    </Box>
  );
}
