import { Handle, Node, Position, type NodeProps } from "@xyflow/react";
import { Stack, Typography } from "@mui/material";
import { TGraphNode } from "../types/graph.types";

export default function DepartmentNode({ data }: NodeProps<Node<TGraphNode>>) {
  const { department } = data;

  return (
    <Stack
      alignItems="center"
      justifyContent="center"
      sx={{
        width: 160,
        height: 80,
        borderRadius: 2,
        bgcolor: data.color,
        color: "#fff",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        position: "relative",
        cursor: "default",
      }}
    >
      <Handle type="target" position={Position.Top} style={{visibility:"hidden", width:0, height:0 }} />
      <Typography fontWeight={600} fontSize={14} textAlign="center" px={1}>
        {department.name}
      </Typography>
      <Typography fontSize={12}>{department.employees_count} موظف</Typography>
      <Handle type="source" position={Position.Bottom} style={{visibility:"hidden", width:0, height:0 }} />
    </Stack>
  );
}
