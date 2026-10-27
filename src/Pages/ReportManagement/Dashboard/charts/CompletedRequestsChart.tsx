import LineChartWithTiles from "@/Components/Charts/LineChartWithTiles";
import ChartTitle from "@/Components/ChartTitle";
import { getCompletedRequestsChartService } from "@/services/reportManagement/dashboard";
import { ILabeledChartItem } from "@/types/chart.type";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function CompletedRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getCompletedRequestsChartService({ period }),
    queryKey: ["charts", "report-dashboard", "completed-requests", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="الطلبات الأكثر إنجازًا"
        period={period}
        setPeriod={setPeriod}
      />

      <LineChartWithTiles
        data={data as ILabeledChartItem[] | undefined}
        isPending={isPending}
        period={period}
      />
    </Box>
  );
}
