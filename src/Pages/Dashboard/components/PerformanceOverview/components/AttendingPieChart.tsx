import styled from "@emotion/styled";
import { Button } from "@mui/material";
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

const ButtonStyled = styled(Button)(() => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontWeight: 700,
  direction: "rtl" as const,
  gap: "8px",
  padding: "8px 16px",
  borderRadius: "8px",
  borderColor: "#E0E0E0",
  color: "#333",
  textTransform: "none" as const,
  "&:hover": {
    borderColor: "#BDBDBD",
    backgroundColor: "#F5F5F5",
  },
}));

export default function AttendingPieChart({ title }: { title: string }) {
  return (
    <Box sx={{ width: "30%" }}>
      <Cards>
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

          <ButtonStyled
            variant="outlined"
            endIcon={
              <img src="/assets/images/icons/chevron-down.svg" alt="arrow" />
            }
            startIcon={<img src="/assets/images/icons/pin.svg" alt="" />}
          >
            شهري
          </ButtonStyled>
        </Box>
        <PieAnimation />
      </Cards>
    </Box>
  );
}
