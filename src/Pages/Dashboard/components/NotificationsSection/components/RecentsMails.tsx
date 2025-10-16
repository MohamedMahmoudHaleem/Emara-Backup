import { Box, Button, Typography } from "@mui/material";
import { SvgColor } from "../../../../../Components/SvgColor/SvgColor";
import CustomCard from "../../../../../Components/ui/CustomCard";

// Sample data array for the leave requests
const Mails = [
  {
    type: "تحديث سياسة الإجازات",
    date: "20-10-2025",
    status: "إدارة الموارد البشرية",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "إجازة طارئة",
    date: "20-10-2025",
    status: "إدارة الموارد البشرية",
    backgroundColor: "#ECFDF3",
    statusColor: "#2E7D32",
  },
  {
    type: "إجازة مرضية",
    date: "20-10-2025",
    status: "إدارة الموارد البشرية",
    backgroundColor: "#ECFDF3",
    statusColor: "#6C737F",
  },
];
export default function RecentMails() {
  return (
    <CustomCard>
      <Box sx={{ p: 2, width: 1 }}>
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
              src="/assets/images/icons/mail.svg"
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
            <Button variant="outlined">عرض الكل</Button>
          </Box>
        </Box>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {Mails.map((request, index) => (
            <CustomCard
              key={index}
              style={{ backgroundColor: "#fff", padding: 16 }}
            >
              <Box sx={{ width: "100%" }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "left",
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
                </Box>
                <Typography variant="subtitle1" fontWeight={700} sx={{ mb: 1 }}>
                  {request.type}
                </Typography>

                <Typography variant="body2" sx={{ color: "grey.600" }}>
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
                  <img src="/assets/images/icons/hr.svg" />
                  <Typography
                    variant="caption"
                    sx={{
                      color: request.statusColor,
                      fontWeight: 500,
                      fontSize: 12,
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
