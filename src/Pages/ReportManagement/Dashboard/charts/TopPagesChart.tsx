import SimpleBarChart from "@/Components/Charts/SimpleBarChart";
import ChartTitle from "@/Components/ChartTitle";
import { getTopPagesChartService } from "@/services/reportManagement/dashboard";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function TopPagesChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getTopPagesChartService({ period }),
    queryKey: ["charts", "report-dashboard", "top-pages", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="الصفحات الأكثر زيارة"
        period={period}
        setPeriod={setPeriod}
      />

      {/* the labels are the pages names */}
      <SimpleBarChart
        data={data}
        isPending={isPending}
        labelFormatter={(label) => label}
      />
    </Box>
  );
}
