import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart, PieSeries } from "@mui/x-charts/PieChart";
import { getTasksChartService } from "../../../../../services/dashboard";
import { useQuery } from "@tanstack/react-query";

const TaskChart = ({
  series,
  isPending,
  size = 250,
}: {
  series: PieSeries[];
  isPending: boolean;
  size?: number;
}) => {
  return (
    <PieChart
      loading={isPending}
      localeText={{
        noData: "لا يوجد بيانات",
        loading: "جار تحميل البيانات ...",
      }}
      width={size}
      height={size}
      series={series}
      slotProps={{
        legend: {
          direction: "horizontal",
          position: { vertical: "bottom", horizontal: "center" },
        },
        tooltip: { sx: { display: "none" } },
      }}
      sx={{
        width: "100%",
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        "& path": {
          stroke: "none",
        },
      }}
    />
  );
};

function ProgressLayers() {
  const { data, isPending } = useQuery({
    queryFn: getTasksChartService,
    queryKey: ["get-tasks-chart"],
  });

  const total = data?.completed + data?.uncompleted;

  const completedData = [
    { id: 0, value: data?.completed, color: "#1B8354" },
    { id: 1, value: total ?? 0 - data?.completed, color: "transparent" },
  ];

  const inProgressData = [
    { id: 0, value: data?.uncompleted, color: "#B8EACB" },
    { id: 1, value: total ?? 0 - data?.uncompleted, color: "transparent" },
  ];

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        p: 3,
        pt: 5,
      }}
    >
      <Box sx={{ width: 250, height: 250, position: "relative" }}>
        <TaskChart
          series={[
            {
              data: inProgressData,
              innerRadius: "70%",
              outerRadius: "100%",
              startAngle: -20,
              endAngle: 340,
              cornerRadius: 3,
            },
          ]}
          isPending={isPending}
          size={230}
        />
        <TaskChart
          series={[
            {
              data: completedData,
              innerRadius: "70%",
              outerRadius: "100%",
              startAngle: -25,
              endAngle: 335,
              cornerRadius: 3,
            },
          ]}
          isPending={isPending}
        />
        <Box
          sx={{
            width: 220,
            height: 220,
            borderRadius: "50%",
            backgroundColor: "#F3FCF6",
            display: "grid",
            placeItems: "center",
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            zIndex: -1,
          }}
        >
          <Box
            sx={{
              width: 160,
              height: 160,
              borderRadius: "50%",
              backgroundColor: "#fff",
            }}
          />
        </Box>
      </Box>

      <Typography
        variant="h5"
        fontWeight={700}
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      >
        {data?.percentage ?? "0%"}
      </Typography>
    </Box>
  );
}

export default function TasksChart({ title }: { title: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Typography variant="subtitle1" fontWeight={700}>
          {title}
        </Typography>

        <Button
          variant="outlined"
          endIcon={<SvgColor src="/assets/images/icons/chevron-down.svg" />}
          startIcon={<img src="/assets/images/icons/filter.svg" alt="" />}
        >
          شهري
        </Button>
      </Box>

      <ProgressLayers />

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: 2,
          mt: 2,
          color: "#555",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#1B8354",
            }}
          />
          <Typography variant="body2">المهام المكتملة</Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          <Box
            sx={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: "#B8EACB",
            }}
          />
          <Typography variant="body2">المهام قيد التنفيذ</Typography>
        </Box>
      </Box>
    </Box>
  );
}
