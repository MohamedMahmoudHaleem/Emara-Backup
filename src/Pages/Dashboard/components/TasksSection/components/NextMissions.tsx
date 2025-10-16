import { Box, Button, Typography } from "@mui/material";
import CustomCard from "../../../../../Components/ui/CustomCard";

// Sample data array for the leave requests
const Missions = [
  {
    type: "اعتماد مطالبات فريق العمل",
    date: "20-10-2025",
    status: "تم التنفيذ",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "حضور أجتماع الأدارة",
    date: "18-10-2025",
    status: "قيد التنفيذ",
    backgroundColor: "#FFFAEB",
    statusColor: "#93370D",
  },
  {
    type: "مراجعة تقرير الأداء الربع سنوي",
    date: "07-10-2025",
    status: "لم تبدأ بعد",
    backgroundColor: "#F9FAFB",
    statusColor: "#1F2A37",
  },
];
export default function NextMissions() {
  return (
    <CustomCard>
      <Box sx={{ p: 3, width: 1 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 6,
            alignItems: "center",
            mb: 3,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <img src="/assets/images/icons/tasks.svg" />
            <Typography
              variant="subtitle1"
              fontWeight={800}
              sx={{ color: "#384250" }}
            >
              المهام القادمة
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
              إنشاء مهمة
            </Button>
            <Button variant="outlined" size="small">
              عرض الكل
            </Button>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Missions.map((request, index) => (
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
                  {request.date}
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
