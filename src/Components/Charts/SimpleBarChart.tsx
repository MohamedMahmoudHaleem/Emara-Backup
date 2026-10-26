import { IChartItem } from "@/types/chart.type";
import { Box } from "@mui/material";
import { axisClasses, BarChart } from "@mui/x-charts";

type Props = {
  data?: IChartItem[];
  isPending?: boolean;
  period?: string;
  /** the labels are dates by default, pass it for other labels (e.g. names) */
  labelFormatter?: (label: string) => string;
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

export default function SimpleBarChart({
  data,
  isPending,
  period,
  labelFormatter = (label) => formatDate(label, period),
}: Props) {
  return (
    <Box
      sx={{
        width: "100%",
        height: 423,
        pt: 2,
        direction: "rtl",
      }}
    >
      <BarChart
        direction="rtl"
        hideLegend={true}
        borderRadius={16}
        dataset={data ? [...(data ?? [])]?.reverse() : ([] as any)}
        series={[
          {
            dataKey: "value",
            color: "#B8EACB",
            valueFormatter: (v) => `${v === 0.001 ? 0 : v}`,
          },
        ]}
        xAxis={[
          {
            dataKey: "label",
            tickLabelStyle: { direction: "rtl" },
            valueFormatter: (v: string) => labelFormatter(v),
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
        }}
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
      />
    </Box>
  );
}
