import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart } from "@mui/x-charts/PieChart";

const backgroundColor = "#F3FCF6";

interface ChartProps {
  completed: number;
  inProgress: number;
}

function ProgressLayers({ completed, inProgress }: ChartProps) {
  const completedData = [
    { id: 0, value: completed, color: "#1B8354" },
    { id: 1, value: 100 - completed, color: backgroundColor },
  ];

  const inProgressData = [
    { id: 0, value: inProgress, color: "#B8EACB" },
    { id: 1, value: 100 - inProgress, color: backgroundColor },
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
      }}
    >
      <PieChart
        width={250}
        height={250}
        series={[
          {
            data: completedData,
            innerRadius: "70%",
            outerRadius: "100%",
            startAngle: -90,
            endAngle: 270,
            cornerRadius: 3,
          },

          {
            data: inProgressData,
            innerRadius: "45%",
            outerRadius: "70%",
            // startAngle: -90,
            // endAngle: 270,
            cornerRadius: 3,
          },
        ]}
        slotProps={{
          legend: {
            direction: "horizontal",
            position: { vertical: "bottom", horizontal: "center" },
          },
        }}
      />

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
        {completed}%
      </Typography>
    </Box>
  );
}

export default function AttendingPieChart({ title }: { title: string }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 5,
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

      <ProgressLayers completed={90} inProgress={55} />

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
