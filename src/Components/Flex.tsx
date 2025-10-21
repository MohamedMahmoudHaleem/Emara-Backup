import type { BoxProps } from "@mui/material";
import { Box, styled } from "@mui/material";

const FlexBoxContainer = styled(Box)(() => ({
  display: "flex",
}));

export default function FlexBox({ children, ...props }: BoxProps) {
  return <FlexBoxContainer {...props}>{children}</FlexBoxContainer>;
}
