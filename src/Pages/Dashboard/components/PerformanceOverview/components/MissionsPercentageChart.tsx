import { Box, Button, Typography } from "@mui/material";
import Cards from "../../../../../Components/ui/cards";

// import { AreaChart } from "@mui/x-charts/AreaChart";
import { LineChart } from "@mui/x-charts";
import { axisClasses } from "@mui/x-charts/ChartsAxis";
import { useState } from "react";

// Sample data mimicking the task percentages
const chartData = [
  { month: "محرم", notExecuted: 5, inProgress: 18, executed: 35 },
  { month: "صفر", notExecuted: 7, inProgress: 16, executed: 34 },
  { month: "ربيع الاول", notExecuted: 10, inProgress: 14, executed: 33 },
  { month: "ربيع الثاني", notExecuted: 10, inProgress: 14, executed: 33 },
  { month: "جماد", notExecuted: 12, inProgress: 18, executed: 32 },
  { month: "رجب", notExecuted: 14, inProgress: 17, executed: 33 },
  { month: "شعبان", notExecuted: 13, inProgress: 17, executed: 34 },
  { month: "رمضان", notExecuted: 15, inProgress: 19, executed: 36 },
];

const valueFormatter = (value: number) => `${value}%`;
// The names of the keys in the data objects
const seriesNames = {
  notExecuted: "لم تنفذ بعد",
  inProgress: "قيد التنفيذ",
  executed: "تم التنفيذ",
};

// The keys for the data
const chartSeries = [
  {
    dataKey: "notExecuted",
    label: seriesNames.notExecuted,
    color: "#B8EACB",
    // stack: 1,
    area: false,
    showMark: false,
  },
  {
    dataKey: "inProgress",
    label: seriesNames.inProgress,
    color: "#1B8354",
    // stack: 1,
    area: false,
    showMark: false,
  },
  {
    dataKey: "executed",
    label: seriesNames.executed,
    color: "#074D31",
    // stack: 1,
    area: false,
    showMark: false,
  },
];

function TaskPercentageChart() {
  const [isHidden, setIsHidden] = useState(true);
  return (
    <Box
      sx={{
        width: "100%",
        height: 350,
        p: 2,
        direction: "rtl",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        {/* Legend (Left aligned/Inline) */}
        <Box
          sx={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "left",
            gap: 2,
          }}
        >
          {chartSeries.map((series) => (
            <Box
              key={series.dataKey}
              sx={{ display: "flex", alignItems: "center", direction: "rtl" }}
            >
              <Box
                sx={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  bgcolor: series.color,
                  ml: 0.5,
                }}
              />
              <Typography variant="caption">{series.label}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <LineChart
        hideLegend={isHidden}
        dataset={chartData}
        xAxis={[
          {
            scaleType: "band",
            dataKey: "month",
            label: "الشهر",
            // Adjust for RTL layout of labels
            data: chartData.map((item) => item.month).reverse(),
            tickLabelStyle: {
              direction: "rtl",
            },
          },
        ]}
        yAxis={[
          {
            label: "المهام %",
            valueFormatter,
            position: "right",
            // Adjust axis label position for RTL/Arabic
            // labelStyle: { transform: "translateX(-10px)" },
          },
        ]}
        series={chartSeries}
        grid={{ vertical: false, horizontal: true }}
        margin={{ top: 10, right: 30, bottom: 40, left: 30 }}
        slotProps={{}}
        // Customizing the axis styles to match the MUI x chart default appearance
        sx={{
          [`.${axisClasses.right} .${axisClasses.label}`]: {
            transform: "translate(9px, 0)",
            fontWeight: 700,
          },
          // Hide axis lines/borders
          [`.${axisClasses.root} line`]: {
            stroke: "none",
          },
          [`.${axisClasses.root} .MuiChartsAxis-line`]: {
            stroke: "none",
          },
        }}
      />
    </Box>
  );
}
// const ButtonStyled = styled(Button)(() => ({
//   display: "flex",
//   alignItems: "center",
//   justifyContent: "center",
//   fontWeight: 700,
//   direction: "rtl" as const,
//   gap: "8px",
//   padding: "8px 16px",
//   borderRadius: "8px",
//   borderColor: "#E0E0E0",
//   color: "#333",
//   textTransform: "none" as const,
//   "&:hover": {
//     borderColor: "#BDBDBD",
//     backgroundColor: "#F5F5F5",
//   },
// }));
export default function MissionsPercentageChart({ title }: { title: string }) {
  return (
    <Box sx={{ width: "80%" }}>
      <Cards>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
            {title}
          </Typography>
          <Button
            variant="outlined"
            endIcon={
              <img src="/assets/images/icons/chevron-down.svg" alt="arrow" />
            }
            startIcon={<img src="/assets/images/icons/pin.svg" alt="" />}
          >
            شهري
          </Button>
        </Box>
        <TaskPercentageChart />
      </Cards>
    </Box>
  );
}
