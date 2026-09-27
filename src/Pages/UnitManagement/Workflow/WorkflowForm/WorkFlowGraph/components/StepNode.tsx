import { Box } from "@mui/material";
import { Handle, Node, Position, type NodeProps } from "@xyflow/react";
import { TGraphNode } from "../types/graph.types";

const hiddenHandle = { visibility: "hidden", width: 0, height: 0 } as const;

export default function StepNode({ data }: NodeProps<Node<TGraphNode>>) {
  return (
    <Box
      data-step={data.index}
      sx={{
        width: 250,
        height: 250,
        borderRadius: 2,
        bgcolor: "#fff",
        position: "relative",
        cursor: "default",
        p: 2,
      }}
      dir="rtl"
    >
      <Handle type="target" position={Position.Top} style={hiddenHandle} />

      <Handle type="source" position={Position.Bottom} style={hiddenHandle} />
    </Box>
  );
}
