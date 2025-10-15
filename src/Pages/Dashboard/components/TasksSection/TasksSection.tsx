import styled from "@emotion/styled";
import { Box } from "@mui/material";
import LeaveRequests from "./components/LeaveRequests";
import NextMissions from "./components/NextMissions";

export default function TasksSection() {
  const Container = styled(Box)(() => ({
    width: "100%",
    display: "flex",
    gap: "16px",
    alignItems: "center",
    justifyContent: "center",
    flexGrow: 1,
  }));

  return (
    <>
      <Container>
        <LeaveRequests />
        <NextMissions />
      </Container>
    </>
  );
}
