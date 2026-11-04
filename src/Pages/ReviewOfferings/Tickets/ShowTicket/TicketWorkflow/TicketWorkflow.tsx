import { IStep } from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/types/graph.types";
import { Box, Typography } from "@mui/material";
import TicketGraph from "./TicketGraph";

type Props = { steps?: IStep[] };

export default function TicketWorkflow({ steps }: Props) {
  return (
    <Box>
      <Box sx={{ p: 2, borderRadius: 2, backgroundColor: "#fff", mb: 1 }}>
        <Typography fontWeight={700} fontSize={20} mb={1}>
          مسار الاعتماد المباشر
        </Typography>
        <Typography>
          هذا النص هو مثال لنص يمكن أن يستبدل في هذه المساحة
        </Typography>
      </Box>

      <TicketGraph steps={steps} />
    </Box>
  );
}
