import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getNotesTypeChartService } from "@/services/notes/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsTypeChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getNotesTypeChartService({ period }),
    queryKey: ["charts", "notes", "type-chart", period],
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
        title="تصنيف الملاحظات"
        period={period}
        setPeriod={setPeriod}
      />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
