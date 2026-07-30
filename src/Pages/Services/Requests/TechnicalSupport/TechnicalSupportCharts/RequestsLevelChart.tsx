import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getTechnicalSupportLevelChartService } from "@/services/technicalSupport/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsLevelChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getTechnicalSupportLevelChartService({ period }),
    queryKey: ["charts", "technical-support", "level-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle
        title="أولوية الطلبات"
        period={period}
        setPeriod={setPeriod}
      />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
