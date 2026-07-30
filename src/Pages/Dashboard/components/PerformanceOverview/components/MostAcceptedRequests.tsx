import LineChartWithTiles from "@/Components/Charts/LineChartWithTiles";
import ChartTitle from "@/Components/ChartTitle";
import { getApprovedRequestsChartService } from "@/services/dashboard";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export default function MostAcceptedRequests({ title }: { title: string }) {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getApprovedRequestsChartService({ period }),
    queryKey: ["get-notes-chart", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title={title} period={period} setPeriod={setPeriod} />

      <LineChartWithTiles data={data} isPending={isPending} period={period} />
    </Box>
  );
}
