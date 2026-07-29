import { ILabeledChartItem } from "@/types/chart.type";
import { Box } from "@mui/material";
import { areaElementClasses, axisClasses, LineChart } from "@mui/x-charts";

type Props = {
  data?: ILabeledChartItem[];
  isPending?: boolean;
  period?: string;
};

const formatDate = (dateString: string, period?: string) => {
  const date = new Date(dateString);
  const format: any = {
    monthly: {
      month: "long",
    },
    daily: {
      day: "numeric",
    },
    yearly: {
      year: "numeric",
    },
  }[period || "monthly"];

  const formatter = new Intl.DateTimeFormat("ar-SA", format);
  return formatter.format(date);
};

export default function LineChartWithTiles({ data, isPending, period }: Props) {
  return (
    <Box
      sx={{
        width: "100%",
        height: 423,
        direction: "rtl",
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
            tickLabelStyle: { direction: "rtl" },
            valueFormatter: (v) => formatDate(v, period),
          },
        ]}
        yAxis={[{ tickLabelStyle: { display: "none" } }]}
        series={[
          {
            dataKey: "value",
            color: "#14573A",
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
            fill: "transparent",
          },
        }}
      />
    </Box>
  );
}
