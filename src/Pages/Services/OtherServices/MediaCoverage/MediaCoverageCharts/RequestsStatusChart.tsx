import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getMediaCoverageStatusChartService } from "@/services/mediaCoverage/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsStatusChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getMediaCoverageStatusChartService({ period }),
    queryKey: ["charts", "media-coverage", "status-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle title="حالات الطلبات" period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
