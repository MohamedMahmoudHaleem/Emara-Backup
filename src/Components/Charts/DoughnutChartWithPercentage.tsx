import { IChartItem } from "@/types/chart.type";
import { generateColorFromRange } from "@/utils/helpers/genrateColorFromRange";
import { Box } from "@mui/material";
import { PieChart } from "@mui/x-charts";
import { useMemo } from "react";

type Props = {
  data?: { counts: IChartItem[]; total: number };
  isPending?: boolean;
  size?: number;
};

export default function DoughnutChartWithPercentage({
  data,
  isPending,
  size = 135,
}: Props) {
  const percentage = useMemo(() => {
    const max = Math.max(...(data?.counts?.map((item) => item.value) ?? []));
    return max && data?.total ? Math.round((max / data?.total) * 100) : 0;
  }, [data]);
  return (
    <Box sx={{ width: 1, position: "relative", height: 1 }}>
      {/* {percentage > 0 && (
        <Typography
          fontWeight={700}
          fontSize={20}
          sx={{
            position: "absolute",
            top: "42%",
            left: "50%",
            transform: "translate(-50%, -50%)",
          }}
        >
          {percentage ? `${percentage ?? 0}%` : "0%"}
        </Typography>
      )} */}
      <PieChart
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
        width={size}
        height={size}
        series={[
          {
            data:
              data?.counts?.map((item) => ({
                ...item,
                color: generateColorFromRange(item?.label),
              })) ?? [],
            innerRadius: "65%",
            outerRadius: "100%",
          },
        ]}
        slotProps={{
          legend: {
            direction: "horizontal",
            position: { vertical: "bottom", horizontal: "center" },
          },
        }}
        sx={{ width: "100%", height: 1 }}
      >
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: "#161616",
          }}
        >
          {percentage ? `${percentage ?? 0}%` : "0%"}
        </text>
      </PieChart>
    </Box>
  );
}
