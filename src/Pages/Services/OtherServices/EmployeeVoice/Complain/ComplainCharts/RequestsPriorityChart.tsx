import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getComplaintsPriorityChartService } from "@/services/employeeVoice/complaints/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsPriorityChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getComplaintsPriorityChartService({ period }),
    queryKey: ["charts", "employee-voice-complaints", "priority-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle title="مستوي الأهمية" period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
