import ChartTitle from "@/Components/ChartTitle";
import { getRequestsChartService } from "@/services/dashboard";
import Box from "@mui/material/Box";
import { PieChart } from "@mui/x-charts/PieChart";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function RequestsPie({ period }: { period?: string }) {
  const { data, isPending } = useQuery({
    queryFn: () => getRequestsChartService({ period }),
    queryKey: ["get-requests-chart", period],
  });

  return (
    <PieChart
      width={120}
      height={120}
      loading={isPending}
      localeText={{
        noData: "لا يوجد بيانات",
        loading: "جار تحميل البيانات ...",
      }}
      series={[
        {
          data: [
            { label: "الإجازات", value: data?.leaves, color: "#1B8354" },
            { label: "الإجتماعات", value: data?.meetings, color: "#B8EACB" },
            {
              label: "الصيانة",
              value: data?.maintenance_requests,
              color: "#F3FCF6",
            },
          ],
        },
      ]}
      slotProps={{
        legend: {
          direction: "horizontal",
          position: { vertical: "bottom", horizontal: "center" },
          sx: { mt: 2, color: "#384250", fontSize: "14px" },
        },
      }}
    />
  );
}

export default function RequestsChart({ title }: { title: string }) {
  const [period, setPeriod] = useState<string>();
  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title={title} period={period} setPeriod={setPeriod} />

      <RequestsPie period={period} />
    </Box>
  );
}
