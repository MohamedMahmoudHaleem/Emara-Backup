import { Box, Typography } from "@mui/material";
import CustomCard from "../../../../../Components/CustomCard";

// Sample data array for the leave requests
const News = [
  {
    type: "إجازة سنويةالامير سعود بن نايف يستقبل مدير عام الإعلام المرئي و المسموع بالم...",
    date: "منذ ساعه",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "الامير سعود بن نايف يستقبل مدير عام الإعلام المرئي و المسموع بالم...",
    date: "منذ ساعه",
    backgroundColor: "#FFFAEB",
    statusColor: "#93370D",
  },
  {
    type: "الامير سعود بن نايف يستقبل مدير عام الإعلام المرئي و المسموع بالم...",
    date: "منذ ساعه",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "الامير سعود بن نايف يستقبل مدير عام الإعلام المرئي و المسموع بالم...",
    date: "منذ ساعه",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
];
export default function LatestNews() {
  return (
    <Box sx={{ p: 3, width: 1 }}>
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {News.map((request, index) => (
          <CustomCard
            key={index}
            style={{ backgroundColor: "#fff", padding: 16 }}
          >
            <Box sx={{ width: "100%" }}>
              <Typography variant="subtitle2" fontWeight={600} sx={{ mb: 2 }}>
                {request.type}
              </Typography>

              <Typography variant="body1" sx={{ color: "text.secondary" }}>
                {request.date}
              </Typography>
            </Box>
          </CustomCard>
        ))}
      </Box>
    </Box>
  );
}
