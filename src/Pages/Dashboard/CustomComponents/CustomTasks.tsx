import { Card, styled } from "@mui/material";

type CustomTasksProps = {
  children?: React.ReactNode;
};
const CardStyle = styled(Card)(() => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "start",
  backgroundColor: "#F9FAFB",
  padding: "24px",
  borderRadius: 8,
  boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.1)",
  border: "1px solid #E5E7EB",
  transition: "all 0.3s ease-in-out",
  boxSizing: "border-box",
}));
export default function CustomTasks({ children }: CustomTasksProps) {
  return <CardStyle>{children}</CardStyle>;
}
