import { getApprovedRequestsChartService } from "@/services/dashboard";
import { Box, Button, Typography } from "@mui/material";
import { areaElementClasses, LineChart } from "@mui/x-charts";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { useQuery } from "@tanstack/react-query";

function NotesLineChart() {
  const { data, isPending } = useQuery({
    queryFn: getApprovedRequestsChartService,
    queryKey: ["get-approved-requests-chart"],
  });

  return (
    <Box
      sx={{
        width: "100%",
        height: 350,
        py: 2,
        direction: "rtl",
      }}
    >
      <LineChart
        hideLegend={true}
        dataset={data ?? []}
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
        xAxis={[
          {
            dataKey: "label",
            scaleType: "band",
            tickLabelStyle: { direction: "rtl", display: "none" },
          },
        ]}
        yAxis={[{ tickLabelStyle: { display: "none" } }]}
        series={[
          {
            dataKey: "value",
            color: "#1B8354",
            area: true,
            curve: "bumpX",
          },
        ]}
        sx={{
          width: 1,
          [`.${axisClasses.root} line`]: {
            stroke: "none",
          },
          [`.${axisClasses.root} .MuiChartsAxis-line`]: {
            stroke: "none",
          },
          [`& .${areaElementClasses.root}`]: {
            fill: "url('#chart-gradient')",
            filter: "none",
          },
        }}
      >
        <defs>
          <linearGradient id="chart-gradient" gradientTransform="rotate(90)">
            <stop offset="0%" stopColor="#54C08A3d" />
            <stop offset="100%" stopColor="#54C08A3d" />
          </linearGradient>
        </defs>
      </LineChart>
    </Box>
  );
}

export default function NotesChart({ title }: { title: string }) {
  return (
    <Box>
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
          {title}
        </Typography>
        <Button
          variant="outlined"
          endIcon={
            <img src="/assets/images/icons/chevron-down.svg" alt="arrow" />
          }
          startIcon={<img src="/assets/images/icons/filter.svg" alt="" />}
        >
          شهري
        </Button>
      </Box>
      <NotesLineChart />
    </Box>
  );
}
