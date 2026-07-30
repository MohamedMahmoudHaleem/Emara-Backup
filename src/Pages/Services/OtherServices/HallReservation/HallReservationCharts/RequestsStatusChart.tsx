import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import { getHallReservationStatusChartService } from "@/services/hallReservation/charts";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function RequestsStatusChart() {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getHallReservationStatusChartService({ period }),
    queryKey: ["charts", "hall-reservation", "status-chart", period],
  });

  return (
    <Box
      sx={{
        backgroundColor: "#fff",
        p: 2,
        borderRadius: "16px",
      }}
    >
      <ChartTitle title="حالة الطلبات" period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage data={data} isPending={isPending} />
    </Box>
  );
}
