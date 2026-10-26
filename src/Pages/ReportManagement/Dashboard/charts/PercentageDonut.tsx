import { Box } from "@mui/material";
import { PieChart } from "@mui/x-charts";

type Props = {
  percentage?: number;
  isPending?: boolean;
  size?: number;
};

// one dark segment for the percentage and a light one for the rest
export default function PercentageDonut({
  percentage = 0,
  isPending,
  size = 135,
}: Props) {
  const value = Math.min(Math.max(Math.round(percentage), 0), 100);

  return (
    <Box sx={{ width: 1, display: "grid", placeItems: "center" }}>
      <PieChart
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
        width={size}
        height={size}
        hideLegend
        series={[
          {
            data: [
              { id: "value", value, color: "#14573A" },
              { id: "rest", value: 100 - value, color: "#F3FCF6" },
            ],
            innerRadius: "65%",
            outerRadius: "100%",
          },
        ]}
        slotProps={{ tooltip: { trigger: "none" } }}
      >
        {!isPending && (
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="central"
            style={{ fontSize: 20, fontWeight: 700, fill: "#161616" }}
          >
            {`${value}%`}
          </text>
        )}
      </PieChart>
    </Box>
  );
}
