import { Box, SxProps, Typography } from "@mui/material";

export type StatusType =
  | "urgent"
  | "under_review"
  | "completed"
  | "rejected"
  | "canceled"
  | "normal"
  | "presence"
  | "upcoming"
  | "pending"
  | "approved"
  | "in_progress"
  | "custom";

interface StatusData {
  backgroundColor: string;
  color: string;
}

const STATUS_DATA: Record<StatusType, StatusData> = {
  urgent: { backgroundColor: "#EFF8FF", color: "#1849A9" },
  under_review: { backgroundColor: "#FFFAEB", color: "#93370D" },
  pending: { backgroundColor: "#FFF4E6", color: "#FF9800" },
  in_progress: { backgroundColor: "#FFFAEB", color: "#93370D" },
  completed: { backgroundColor: "#ECFDF3", color: "#085D3A" },
  approved: { backgroundColor: "#E8F5E9", color: "#4CAF50" },
  rejected: { backgroundColor: "#FFEBEE", color: "#F44336" },
  canceled: { backgroundColor: "#FEF3F2", color: "#912018" },
  normal: { backgroundColor: "#E3F2FD", color: "#1976D2" },
  presence: { backgroundColor: "#EFF8FF", color: "#1849A9" },
  upcoming: { backgroundColor: "#FFFAEB", color: "#93370D" },
  custom: { backgroundColor: "", color: "" },
};
const STATUS_LOCALIZATION = {
  urgent: "عاجلة",
  under_review: "قيد المراجعة",
  pending: "قيد التنفيذ",
  in_progress: "قيد التنفيذ",
  completed: "مكتمل",
  approved: "معتمد",
  rejected: "مرفوض",
  canceled: "ملغى",
  normal: "عاديه",
  presence: "حضورى",
  upcoming: "قادم",
  custom: "",
};

export default function StatusChip({
  status,
  text,
  color,
  backgroundColor,
  removeDot,
  sx,
}: {
  status: StatusType;
  text?: string;
  color?: string;
  backgroundColor?: string;
  removeDot?: boolean;
  sx?: SxProps;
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
        ...sx,
      }}
    >
      {!removeDot && (
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            bgcolor: color || STATUS_DATA[status]?.color,
          }}
        />
      )}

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
