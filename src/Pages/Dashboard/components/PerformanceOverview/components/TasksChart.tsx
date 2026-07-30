import DoughnutChartWithPercentage from "@/Components/Charts/DoughnutChartWithPercentage";
import ChartTitle from "@/Components/ChartTitle";
import Box from "@mui/material/Box";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { getTasksChartService } from "../../../../../services/dashboard";

export default function TasksChart({ title }: { title: string }) {
  const [period, setPeriod] = useState<string>();

  const { data, isPending } = useQuery({
    queryFn: () => getTasksChartService({ period }),
    queryKey: ["get-tasks-chart", period],
  });

  return (
    <Box sx={{ backgroundColor: "#fff", p: 2, borderRadius: "16px" }}>
      <ChartTitle title={title} period={period} setPeriod={setPeriod} />

      <DoughnutChartWithPercentage
        data={{
          counts: [
            { label: "المكتملة", value: data?.completed },
            { label: "الغير مكتملة", value: data?.uncompleted },
          ],
          total: data?.completed + data?.uncompleted,
        }}
        isPending={isPending}
      />
    </Box>
  );
}
