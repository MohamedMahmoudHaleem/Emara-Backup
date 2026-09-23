import { Handle, Node, Position, type NodeProps } from "@xyflow/react";
import { Avatar, Box, Divider, Stack, Typography } from "@mui/material";
import { TGraphNode } from "../types/graph.types";
import { IUser } from "@/types/user.type";

export default function WorkflowNode({ data }: NodeProps<Node<TGraphNode>>) {
  const { workflow } = data;

  return (
    <>
      <Box
        sx={{
          width: 368,
          borderRadius: 2,
          bgcolor: "#fff",
          position: "relative",
          cursor: "default",
          p: 2,
        }}
        dir="rtl"
      >
        <Handle
          type="target"
          position={Position.Top}
          style={{ visibility: "hidden", width: 0, height: 0 }}
        />
        <Stack direction="row" justifyContent="space-between">
          <Typography fontWeight={700} color="#1F2A37" variant="h6">
            {workflow.name}
          </Typography>
        </Stack>

        <Typography color="#1F2A37" sx={{ mt: 1, mb: 3 }}>
          الإدارة الرئيسية
        </Typography>

        <Stack direction="row" justifyContent="space-between">
          <Manager manager={workflow?.manager} />
          <Manager
            manager={workflow?.general_manager}
            position="مدير عام الإدارة"
          />
        </Stack>

        <Divider sx={{ borderColor: "#F3F4F6", my: 2 }} />

        <Box sx={{ display: "flex" }}>
          {/* <Avatar
                src={employee?.avatar?.url || ""}
                alt={employee?.name}
                style={{ width: 32, height: 32 }}
              >
                {employee?.name?.charAt(1)?.toUpperCase()}
              </Avatar> */}
        </Box>

        <Handle
          type="source"
          position={Position.Bottom}
          style={{
            visibility: "hidden",
            width: 0,
            height: 0,
            marginBottom: "2px",
          }}
        />
      </Box>
    </>
  );
}

const Manager = ({
  manager,
  position,
}: {
  manager: IUser;
  position?: string;
}) => {
  return (
    <Stack direction="row" gap={1}>
      <Avatar
        src={manager?.avatar?.url || ""}
        alt={manager?.name}
        style={{ width: 32, height: 32 }}
      >
        {manager?.name?.charAt(0)?.toUpperCase()}
      </Avatar>
      <Box>
        <Typography fontWeight={700} variant="body2">
          {manager?.name}
        </Typography>
        <Typography color="#1F2A37" variant="caption">
          {position ?? "مدير الإدارة"}
        </Typography>
      </Box>
    </Stack>
  );
};
