import FilterSelect from "@/Pages/Dashboard/FilterSelect";
import { getNotesChartService } from "@/services/dashboard";
import { Box, Typography } from "@mui/material";
import { BarChart } from "@mui/x-charts";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

function NotesLineChart({ period }: { period?: string }) {
  const { data, isPending } = useQuery({
    queryFn: () => getNotesChartService({ period }),
    queryKey: ["get-notes-chart", period],
  });
console.log(data);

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
      dataset={
        data
          ? [
              ...(data?.map((d: { label: string; value: number }) => ({
                label: d.label,
                value: d.value === 0 ? 0.001 : d.value,
              })) ?? []),
            ]?.reverse()
          : []
      }
      series={[
        {
          dataKey: "value",
          color: "#B8EACB",
          valueFormatter: (v) => `${v === 0.001 ? 0 : v}`,
          minBarSize: 4,
        },
      ]}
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
          fill: "url(#barCapPattern)",
        },
      }}
      loading={isPending}
      localeText={{
        noData: "لا يوجد بيانات",
        loading: "جار تحميل البيانات ...",
      }}
    >
      <defs>
        <pattern
          id="barCapPattern"
          patternUnits="objectBoundingBox"
          width="1"
          height="1"
        >
          <rect x="0" y="0" width="100%" height="6" fill="#1B8354A3" />

          <rect x="0" y="6" width="100%" height="6" fill="#ffffff" />

          <rect x="0" y="12" width="100%" height="100%" fill="#cfe7df" />
        </pattern>
      </defs>
    </BarChart>
  </Box>
);
}

export default function NotesChart({ title }: { title: string }) {
  const [period, setPeriod] = useState<string>();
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

        <FilterSelect value={period} setValue={setPeriod} />
      </Box>
      <NotesLineChart period={period} />
    </Box>
  );
}
