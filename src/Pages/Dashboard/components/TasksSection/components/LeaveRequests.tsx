import { Box, Button, Typography } from "@mui/material";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";
import CustomCard from "../../../../../Components/ui/CustomCard";

// Sample data array for the leave requests
const leaveRequests = [
  {
    type: "إجازة سنوية",
    startDate: "20-10-2025",
    endDate: "25-10-2025",
    status: "معتمدة",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "إجازة طارئة",
    startDate: "18-10-2025",
    endDate: "18-10-2025",
    status: "قيد المراجعة",
    backgroundColor: "#FFFAEB",
    statusColor: "#93370D",
  },
  {
    type: "إجازة مرضية",
    startDate: "07-10-2025",
    endDate: "10-10-2025",
    status: "معتمدة",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
];
export default function LeaveRequests() {
  return (
    <CustomCard>
      <Box sx={{ p: 3, width: 1 }}>
        <Box
          sx={{
            display: "flex",
            gap: 6,
            alignItems: "center",
            mb: 3,
            width: 1,
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <SvgColor
              src="/assets/images/icons/calendar.svg"
              color="#1B8354"
              width={18}
            />
            <Typography
              variant="subtitle1"
              fontWeight={800}
              sx={{ color: "#384250" }}
            >
              طلبات الإجازات
            </Typography>
          </Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              size="small"
              startIcon={
                <img
                  src={"/assets/images/icons/plus.svg"}
                  alt="plus icon"
                  style={{ width: 18, height: 18 }}
                />
              }
            >
              طلب إجازة جديدة
            </Button>
            <Button variant="outlined">عرض الكل</Button>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {leaveRequests.map((request, index) => (
            <CustomCard key={index} style={{ backgroundColor: "#fff" }}>
              <Box sx={{ width: "100%" }}>
                <Typography
                  variant="subtitle1"
                  fontWeight={700}
                  sx={{ mb: 1, direction: "rtl" }}
                >
                  {request.type}
                </Typography>

                <Typography
                  variant="body1"
                  sx={{ color: "grey.600", direction: "rtl" }}
                >
                  {request.startDate} إلى {request.endDate}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "right",
                    mt: 1.5,
                    direction: "rtl",
                    backgroundColor: request.backgroundColor,
                    width: "fit-content",
                    borderRadius: 3,
                    p: 1,
                  }}
                >
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: request.statusColor,
                    }}
                  />

                  <Typography
                    variant="caption"
                    sx={{
                      color: request.statusColor,
                      fontWeight: 600,
                      fontSize: 14,
                      mr: 0.5,
                    }}
                  >
                    {request.status}
                  </Typography>
                </Box>
              </Box>
            </CustomCard>
          ))}
        </Box>
      </Box>
    </CustomCard>
  );
}
