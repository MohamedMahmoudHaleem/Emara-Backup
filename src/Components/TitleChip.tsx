import { Box, Typography } from "@mui/material";

// export type StatusType =
//   | "urgent"
//   | "underReview"
//   | "completed"
//   | "rejected"
//   | "normal"
//   | "pending"
//   | "approved"; // Add all your statuses

interface ChipProps {
  title: string;
  backgroundColor: string;
  color: string;
}

// const STATUS_DATA: Record<StatusType, StatusData> = {
//   urgent: { backgroundColor: "#EFF8FF", color: "#1849A9" },
//   underReview: { backgroundColor: "#FFFAEB", color: "#93370D" },
//   pending: { backgroundColor: "#FFF4E6", color: "#FF9800" },
//   completed: { backgroundColor: "#ECFDF3", color: "#085D3A" },
//   approved: { backgroundColor: "#E8F5E9", color: "#4CAF50" },
//   rejected: { backgroundColor: "#FFEBEE", color: "#F44336" },
//   normal: { backgroundColor: "#E3F2FD", color: "#1976D2" },
// };
// const STATUS_LOCALIZATION = {
//   urgent: "عاجلة",
//   underReview: "قيد المراجعة",
//   pending: "قيد التنفيذ",
//   completed: "مكتمل",
//   approved: "معتمد",
//   rejected: "مرفوض",
//   normal: "عاديه",
// };

export default function TitleChip({
  title,
  color,
  backgroundColor,
}: ChipProps) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "right",
        backgroundColor: backgroundColor,
        width: "fit-content",
        borderRadius: 50,
        px: 1,
        py: 0.5,
        gap: 0.5,
      }}
    >
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          bgcolor: color,
        }}
      />

      <Typography
        variant="caption"
        sx={{
          color: color,
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {title}
      </Typography>
    </Box>
  );
}
