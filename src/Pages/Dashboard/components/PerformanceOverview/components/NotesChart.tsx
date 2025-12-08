import { getNotesChartService } from "@/services/dashboard";
import { Box, Button, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { useQuery } from "@tanstack/react-query";

function NotesLineChart() {
  const { data, isPending } = useQuery({
    queryFn: getNotesChartService,
    queryKey: ["get-notes-chart"],
  });

  return (
    <Box
      sx={{
        width: "100%",
        height: 350,
        pt: 2,
        direction: "rtl",
      }}
    >
      <BarChart
        direction="rtl"
        hideLegend={true}
        dataset={data ?? []}
        series={[{ dataKey: "value", color: "#B8EACB" }]}
        xAxis={[
          {
            dataKey: "label",
            tickLabelStyle: { direction: "rtl", display: "none" },
          },
        ]}
        yAxis={[{ tickLabelStyle: { display: "none" } }]}
        sx={{
          [`.${axisClasses.right} .${axisClasses.label}`]: {
            transform: "translate(9px, 0)",
            fontWeight: 700,
          },
          [`.${axisClasses.root} line`]: {
            stroke: "none",
          },
          [`.${axisClasses.root} .MuiChartsAxis-line`]: {
            stroke: "none",
          },
          "& .MuiBarElement-root": {
            fill: "url(#barCapGradient)",
          },
        }}
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
      >
        <defs>
          <linearGradient id="barCapGradient" x1="0" x2="0" y1="0" y2="1">
            {/* top 2px → dark green */}
            <stop offset="0%" stopColor="#1B8354A3" />
            <stop offset="3%" stopColor="#1B8354A3" />

            {/* next 2px → white */}
            <stop offset="3%" stopColor="#ffffff" />
            <stop offset="6%" stopColor="#ffffff" />

            {/* rest → bar fill */}
            <stop offset="6%" stopColor="#cfe7df" />
            <stop offset="100%" stopColor="#cfe7df" />
          </linearGradient>
        </defs>
      </BarChart>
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
