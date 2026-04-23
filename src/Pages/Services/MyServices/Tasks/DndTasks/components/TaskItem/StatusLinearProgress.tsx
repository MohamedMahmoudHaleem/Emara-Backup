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
        todo: "#E5E7EB",
        in_progress: "#1570EF",
        under_review: "#DBA102",
        done: "#079455",
      }[status],
    },
  };
});

export default StatusLinearProgress;
