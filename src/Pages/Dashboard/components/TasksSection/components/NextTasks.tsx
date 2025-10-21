import { Box, Typography } from "@mui/material";
import CustomCard from "../../../../../Components/CustomCard";
import StatusChip, { type StatusType } from "../../../../../Components/StatusChip";


interface Task {
  type: string;
  date: string;
  status: StatusType;
  backgroundColor: string;
  statusColor: string;
}

// Sample data array for the leave requests
const tasks: Task[] = [
  {
    type: "اعتماد مطالبات فريق العمل",
    date: "20-10-2025",
    status: "rejected",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "حضور أجتماع الأدارة",
    date: "18-10-2025",
    status: "pending",
    backgroundColor: "#FFFAEB",
    statusColor: "#93370D",
  },
  {
    type: "مراجعة تقرير الأداء الربع سنوي",
    date: "07-10-2025",
    status: "completed",
    backgroundColor: "bg.secondary",
    statusColor: "#1F2A37",
  },
];
export default function NextTasks() {
  return (
    <Box sx={{ p: 3, width: 1 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {tasks.map((request, index) => (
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
                sx={{ color: "text.secondary", direction: "rtl" }}
              >
                {request.date}
              </Typography>

              {/* <Box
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
