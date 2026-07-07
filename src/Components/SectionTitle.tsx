import { Box, Typography, type SxProps } from "@mui/material";
import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  description?: string;
  button?: ReactNode;
  sx?: SxProps;
};
export default function SectionTitle({
  title,
  description,
  button,
  sx,
}: SectionProps) {
  return (
    <Box
      display={"flex"}
      justifyContent={"space-between"}
      mb={3}
      sx={{ ...sx }}
    >
      <Box>
        <Typography fontWeight={700} fontSize={18} mb={1}>
          {title}
        </Typography>
        <Typography fontSize={14} color="#384250">
          {description}
        </Typography> 
      </Box>
      <div style={{ alignSelf: "start" }}>{button}</div>
    </Box>
  );
}
