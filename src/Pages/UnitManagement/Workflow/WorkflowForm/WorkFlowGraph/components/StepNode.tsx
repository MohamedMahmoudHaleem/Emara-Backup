import { Box, Typography } from "@mui/material";
import { Handle, Node, Position, type NodeProps } from "@xyflow/react";
import { STEP_COLORS, StepColor } from "../../../statusColor.enum";
import { TGraphNode } from "../types/graph.types";

const hiddenHandle = { visibility: "hidden", width: 0, height: 0 } as const;

export default function StepNode({ data }: NodeProps<Node<TGraphNode>>) {
  const stepColor =
    STEP_COLORS[
      (data?.step?.status?.color?.value ??
        data?.step?.status?.color ??
        "transparent") as StepColor
    ];

  return (
    <Box
      data-step={data.index}
      sx={{
        width: 250,
        height: 150,
        borderRadius: 2,
        bgcolor: "#fff",
        position: "relative",
        cursor: "default",
        p: 2,
        border: data?.step?.isCurrentStep
          ? `2px dashed ${stepColor?.borderColor}`
          : "none",
      }}
      dir="rtl"
    >
      <Handle type="target" position={Position.Top} style={hiddenHandle} />
      <Typography color="#1F2A37" fontWeight={700} variant="h6">
        مرحلة {data?.step?.title}
      </Typography>

      <Box
        sx={{
          backgroundColor: stepColor?.bgColor,
          color: stepColor?.color,
          border: `1px solid ${stepColor?.borderColor}`,
          px: 1,
          py: 0.5,
          width: "fit-content",
          borderRadius: 0.5,
          my: 1,
        }}
      >
        <Typography>{data?.step?.status?.name}</Typography>
      </Box>

      <Typography>
        {data?.step?.audiences
          ?.map((audience) =>
            typeof audience === "string"
              ? {
                  manager: "مدير",
                  general_manager: "مدير عام",
                  employees: "موظف",
                }[audience]
              : audience?.label,
          )
          .filter(Boolean)
          .join(", ")}
      </Typography>
      <Handle type="source" position={Position.Bottom} style={hiddenHandle} />
    </Box>
  );
}
