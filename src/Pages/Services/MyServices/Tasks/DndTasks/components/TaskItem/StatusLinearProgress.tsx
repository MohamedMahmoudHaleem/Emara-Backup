import { LinearProgress, linearProgressClasses, styled } from "@mui/material";
import { Status } from "../../../types/tasks.type";

interface StatusLinearProgressProps {
  status: Status;
}

const StatusLinearProgress = styled(LinearProgress, {
  shouldForwardProp: (prop) => prop !== "status",
})<StatusLinearProgressProps>(({ status }) => {
  return {
    height: 8,
    borderRadius: 4,
    [`&.${linearProgressClasses.colorPrimary}`]: {
      backgroundColor: "#E5E7EB",
    },
    [`& .${linearProgressClasses.bar}`]: {
      borderRadius: 4,
      backgroundColor: {
        todo: "#1570EF",
        in_progress: "#DBA102",
        done: "#079455",
      }[status],
    },
  };
});

export default StatusLinearProgress;
