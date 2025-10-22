import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  description?: string;
  button?: ReactNode;
};
export default function SectionTitle({ title, description, button }: SectionProps) {
  return (
    <Box display={"flex"} justifyContent={"space-between"} mb={3}>
      <Box>
        <Typography fontWeight={700} fontSize={18} mb={1}>
          {title}
        </Typography>
        <Typography fontSize={14}>{description}</Typography>
      </Box>
      <div style={{ alignSelf: "start" }}>{button}</div>
    </Box>
  );
}
