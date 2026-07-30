import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getGuidelinesFileTypeChartService } from "@/services/regulations/guidelines/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsFileTypeChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getGuidelinesFileTypeChartService({ period }),
    queryKey: ["charts", "regulations-guidelines", "file-type-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle title="تصنيف الملفات" period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
