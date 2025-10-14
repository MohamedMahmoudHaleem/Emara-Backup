import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart } from "@mui/x-charts/PieChart";
import Cards from "../../../../../Components/ui/cards";

const attendanceData = [
  { id: 1, value: 30, label: "نسبة الإجازات", color: "#E5E7EB" },
  { id: 2, value: 70, label: "نسبة الحضور", color: "#1B8354" },
];

const valueFormatter = (item: { value: number }) => `${item.value}%`;

function PieAnimation() {
  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PieChart
        height={250}
        width={250}
        series={[
          {
            data: attendanceData,
            innerRadius: 60,
            // arcLabel: (params) => `${params.value}%`,
            arcLabelMinAngle: 20,
            valueFormatter,
          },
        ]}
        slotProps={{
          legend: {
            direction: "horizontal",
            position: { vertical: "bottom", horizontal: "center" },
          },
        }}
      />
    </Box>
  );
}

export default function AttendingPieChart({ title }: { title: string }) {
  return (
    <Box sx={{ width: "100%" }}>
      <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 3, mt: 8 }}>
        {title}
      </Typography>
      <Cards>
        <PieAnimation />
      </Cards>
    </Box>
  );
}
