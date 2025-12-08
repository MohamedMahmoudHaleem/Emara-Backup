import { getApprovedRequestsChartService } from "@/services/dashboard";
import { Box, Button, Typography } from "@mui/material";
import { areaElementClasses, LineChart, type LineSeries } from "@mui/x-charts";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { useQuery } from "@tanstack/react-query";

interface Series extends LineSeries {
  label: string;
}

const chartData = [
  { month: "محرم", notExecuted: 5 },
  { month: "صفر", notExecuted: 7 },
  { month: "ربيع الاول", notExecuted: 10 },
  { month: "ربيع الثاني", notExecuted: 10 },
  { month: "جماد", notExecuted: 12 },
  { month: "رجب", notExecuted: 14 },
  { month: "شعبان", notExecuted: 13 },
  { month: "رمضان", notExecuted: 15 },
];

const seriesNames = {
  notExecuted: "لم تنفذ بعد",
};

const chartSeries: Series[] = [
  {
    dataKey: "notExecuted",
    label: seriesNames.notExecuted,
    color: "#1B8354",
    stack: "1",
    area: true,
    curve: "bumpX",
  },
];

function NotesLineChart() {
  const { data, isPending } = useQuery({
    queryFn: getApprovedRequestsChartService,
    queryKey: ["get-approved-requests-chart"],
  });

  console.log(data, isPending);

  return (
    <Box
      sx={{
        width: "100%",
        height: 350,
        p: 2,
        direction: "rtl",
      }}
    >
      <LineChart
        hideLegend={true}
        dataset={chartData}
        // xAxis={[
        //   {
        //     // dataKey: "month",
        //     tickLabelStyle: { direction: "rtl", display: "none" },
        //   },
        // ]}
        yAxis={[
          { dataKey: "notExecuted", tickLabelStyle: { display: "none" } },
        ]}
        series={chartSeries}
        sx={{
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
