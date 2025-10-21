import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";
import FlexBox from "./Flex";

type SectionProps = {
  title: string;
  descreption?: string;
  button?: ReactNode;
};
export default function SectionTitle({
  title,
  descreption,
  button,
}: SectionProps) {
  return (
    <FlexBox justifyContent={"space-between"} mb={3}>
      <Box>
        <Typography fontWeight={700} fontSize={18} mb={1}>
          {title}
        </Typography>
        <Typography fontSize={14}>{descreption}</Typography>
      </Box>
      <div style={{ alignSelf: "start" }}>{button}</div>
    </FlexBox>
  );
}
