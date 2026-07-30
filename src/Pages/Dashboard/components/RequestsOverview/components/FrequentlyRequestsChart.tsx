import SimpleBarChart from "@/Components/Charts/SimpleBarChart";
import ChartTitle from "@/Components/ChartTitle";
import { getNotesFrequentlyChartService } from "@/services/notes/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function FrequentlyRequestsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getNotesFrequentlyChartService({ period }),
    queryKey: ["charts", "notes", "frequently-requests", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="معدل الملاحظات"
        period={period}
        setPeriod={setPeriod}
      />
      <SimpleBarChart data={data} isPending={isPending} period={period} />
    </Box>
  );
}
