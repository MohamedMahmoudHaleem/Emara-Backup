import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart } from "@mui/x-charts/PieChart";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";
import CustomCard from "../../../../../Components/ui/CustomCard";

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
        height={326}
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
    <Box>
      <CustomCard>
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
            startIcon={<img src="/assets/images/icons/pin.svg" alt="" />}
          >
            شهري
          </Button>
        </Box>
        <PieAnimation />
      </CustomCard>
    </Box>
  );
}
