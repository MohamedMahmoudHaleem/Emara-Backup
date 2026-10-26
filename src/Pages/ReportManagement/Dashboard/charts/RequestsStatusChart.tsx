import ChartTitle from "@/Components/ChartTitle";
import { getRequestsStatusChartService } from "@/services/reportManagement/dashboard";
import { Box } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PercentageDonut from "./PercentageDonut";

const statusData = {
  open: { title: "الطلبات المفتوحة", key: "open_percentage" },
  closed: { title: "الطلبات المغلقة", key: "closed_percentage" },
} as const;

type Props = { status: keyof typeof statusData };

export default function RequestsStatusChart({ status }: Props) {
  const [period, setPeriod] = useState<string>();
  const { title, key } = statusData[status];

  const { data, isPending } = useQuery({
    queryFn: () => getRequestsStatusChartService({ period }),
    queryKey: ["charts", "report-dashboard", "requests-status", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title={title} period={period} setPeriod={setPeriod} />

      <PercentageDonut percentage={data?.[key]} isPending={isPending} />
    </Box>
  );
}
