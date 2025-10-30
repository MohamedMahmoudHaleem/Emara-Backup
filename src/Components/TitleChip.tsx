import { Box, Typography } from "@mui/material";

interface ChipProps {
  title: string;
  backgroundColor: string;
  color: string;
  dotted?: boolean;
  styles?: React.CSSProperties;
}
export default function TitleChip({
  title,
  color,
  backgroundColor,
  dotted = true,
  styles,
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
        ...styles,
      }}
    >
      {dotted && (
        <Box
          sx={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            bgcolor: color,
          }}
        />
      )}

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
