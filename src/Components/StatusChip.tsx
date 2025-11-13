import { Box, Typography } from "@mui/material";

export type StatusType =
  | "urgent"
  | "underReview"
  | "completed"
  | "rejected"
  | "normal"
  | "presence"
  | "coming"
  | "pending"
  | "approved"
  | "under_review"; // Add all your statuses

interface StatusData {
  backgroundColor: string;
  color: string;
}

const STATUS_DATA: Record<StatusType, StatusData> = {
  urgent: { backgroundColor: "#EFF8FF", color: "#1849A9" },
  underReview: { backgroundColor: "#FFFAEB", color: "#93370D" },
  under_review: { backgroundColor: "#FFFAEB", color: "#93370D" },
  pending: { backgroundColor: "#FFF4E6", color: "#FF9800" },
  completed: { backgroundColor: "#ECFDF3", color: "#085D3A" },
  approved: { backgroundColor: "#E8F5E9", color: "#4CAF50" },
  rejected: { backgroundColor: "#FFEBEE", color: "#F44336" },
  normal: { backgroundColor: "#E3F2FD", color: "#1976D2" },
  presence: { backgroundColor: "#EFF8FF", color: "#1849A9" },
  coming: { backgroundColor: "#FFFAEB", color: "#93370D" },
};
const STATUS_LOCALIZATION = {
  urgent: "عاجلة",
  underReview: "قيد المراجعة",
  under_review: "قيد المراجعة",
  pending: "قيد التنفيذ",
  completed: "مكتمل",
  approved: "معتمد",
  rejected: "مرفوض",
  normal: "عاديه",
  presence: "حضورى",
  coming: "قادم",
};

export default function StatusChip({
  status,
  text,
  color,
  backgroundColor,
}: {
  status: StatusType;
  text?: string;
  color?: string;
  backgroundColor?: string;
}) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "right",
        backgroundColor:
          backgroundColor || STATUS_DATA[status]?.backgroundColor,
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
          bgcolor: color || STATUS_DATA[status]?.color,
        }}
      />

      <Typography
        variant="caption"
        sx={{
          color: color || STATUS_DATA[status]?.color,
          fontWeight: 600,
          fontSize: 14,
        }}
      >
        {text || STATUS_LOCALIZATION[status]}
      </Typography>
    </Box>
  );
}
