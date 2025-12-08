import { getRequestsChartService } from "@/services/dashboard";
import { SvgColor } from "@Components/SvgColor/SvgColor";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { PieChart } from "@mui/x-charts/PieChart";
import { useQuery } from "@tanstack/react-query";

function RequestsPie() {
  const { data, isPending } = useQuery({
    queryFn: getRequestsChartService,
    queryKey: ["get-requests-chart"],
  });

  return (
    <Box sx={{ pt: 5 }}>
      <PieChart
        width={250}
        height={250}
        loading={isPending}
        localeText={{
          noData: "لا يوجد بيانات",
          loading: "جار تحميل البيانات ...",
        }}
        series={[
          {
            data: [
              { label: "الإجازات", value: data?.leaves, color: "#1B8354" },
              { label: "الإجتماعات", value: data?.meetings, color: "#B8EACB" },
              {
                label: "الصيانة",
                value: data?.maintenance_requests,
                color: "#F3FCF6",
              },
            ],
          },
        ]}
        slotProps={{
          legend: {
            direction: "horizontal",
            position: { vertical: "bottom", horizontal: "center" },
            sx: { mt: 5 },
          },
        }}
      />
    </Box>
  );
}

export default function RequestsChart({ title }: { title: string }) {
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

      <RequestsPie />
    </Box>
  );
}
