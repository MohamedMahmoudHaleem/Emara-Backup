import LineChartWithGradientArea from "@/Components/Charts/LineChartWithGradientArea";
import ChartTitle from "@/Components/ChartTitle";
import { getTopOfferingsChartService } from "@/services/reportManagement/dashboard";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function TopOfferingsChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getTopOfferingsChartService({ period }),
    queryKey: ["charts", "report-dashboard", "top-offerings", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle
        title="الخدمات الأكثر استخدامًا"
        period={period}
        setPeriod={setPeriod}
      />

      <Box sx={{ height: 423 }}>
        <LineChartWithGradientArea data={data} isPending={isPending} />
      </Box>
    </Box>
  );
}
