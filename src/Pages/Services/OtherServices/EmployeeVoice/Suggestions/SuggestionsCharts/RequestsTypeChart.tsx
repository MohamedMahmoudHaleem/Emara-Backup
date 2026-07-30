import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getSuggestionsTypeChartService } from "@/services/employeeVoice/suggestions/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsTypeChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getSuggestionsTypeChartService({ period }),
    queryKey: ["charts", "employee-voice-suggestions", "type-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle title="تصنيف الطلبات" period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
