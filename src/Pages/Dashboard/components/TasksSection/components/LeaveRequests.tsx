import { Box, Typography } from "@mui/material";
import CustomCard from "../../../../../Components/CustomCard";
import StatusChip, { type StatusType } from "../../../../../Components/StatusChip";


interface LeaveRequest {
  type: string;
  startDate: string;
  endDate: string;
  status: StatusType;
  backgroundColor: string;
  statusColor: string;
}

// Sample data array for the leave requests
const leaveRequests: LeaveRequest[] = [
  {
    type: "إجازة سنوية",
    startDate: "20-10-2025",
    endDate: "25-10-2025",
    status: "approved",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "إجازة طارئة",
    startDate: "18-10-2025",
    endDate: "18-10-2025",
    status: "underReview",
    backgroundColor: "#FFFAEB",
    statusColor: "#93370D",
  },
  {
    type: "إجازة مرضية",
    startDate: "07-10-2025",
    endDate: "10-10-2025",
    status: "normal",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
];
export default function LeaveRequests() {
  return (
    <Box sx={{ p: 3, width: 1 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {leaveRequests.map((request, index) => (
          <CustomCard key={index} style={{ backgroundColor: "#fff" }}>
            <Box sx={{ width: "100%" }}>
              <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                {request.type}
              </Typography>

              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                {request.startDate} إلى {request.endDate}
              </Typography>
{/* 
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "right",
                  mt: 1.5,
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
              </Box> */}
              <StatusChip status={request.status}/>
            </Box>
          </CustomCard>
        ))}
      </Box>
    </Box>
  );
}
