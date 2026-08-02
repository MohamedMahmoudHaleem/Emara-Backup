import { IChartItem } from "@/types/chart.type";
import { Box } from "@mui/material";
import {
  areaElementClasses,
  axisClasses,
  LineChart,
  lineElementClasses,
} from "@mui/x-charts";

type Props = {
  data?: IChartItem[];
  isPending?: boolean;
};

export default function LineChartWithGradientArea({ data, isPending }: Props) {
  return (
    <Box
      sx={{
        width: 1,
        height: 1,
        direction: "rtl",
        minHeight: "155px",
      }}
    >
      <LineChart
        hideLegend={true}
        dataset={data ? [...data]?.reverse() : ([] as any)}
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
            showMark: false,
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
          [`& .${lineElementClasses.root}`]: {
            stroke: "#B8EACB",
          },
        }}
      >
        <defs>
          <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1.1">
            <stop offset="2.02%" stopColor="#B8EACB" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>
      </LineChart>
    </Box>
  );
}
