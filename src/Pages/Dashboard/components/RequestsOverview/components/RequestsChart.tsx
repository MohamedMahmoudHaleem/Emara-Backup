import FilterSelect from "@/Pages/Dashboard/FilterSelect";
import { getRequestsChartService } from "@/services/dashboard";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart } from "@mui/x-charts/PieChart";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function RequestsPie({ period }: { period?: string }) {
  const { data, isPending } = useQuery({
    queryFn: () => getRequestsChartService({ period }),
    queryKey: ["get-requests-chart", period],
  });

  return (
    <Box sx={{ pt: 5 }}>
      <PieChart
        width={250}
        height={250}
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
            sx: { mt: 5, color: "#384250", fontSize:"14px" },
          },
        }}
      />
    </Box>
  );
}

export default function RequestsChart({ title }: { title: string }) {
  const [period, setPeriod] = useState<string>();
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="subtitle1" fontWeight={700}>
          {title}
        </Typography>

        <FilterSelect value={period} setValue={setPeriod} />
      </Box>

      <RequestsPie period={period} />
    </Box>
  );
}
