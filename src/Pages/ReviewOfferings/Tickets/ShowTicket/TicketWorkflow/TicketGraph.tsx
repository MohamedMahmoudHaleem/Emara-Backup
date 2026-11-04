import StepNode from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/components/StepNode";
import {
  IStep,
  TGraphEdge,
  TGraphNode,
} from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/types/graph.types";
import { getCircularLayout } from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/utils/elkLayout";
import { buildWorkflowGraph } from "@/Pages/UnitManagement/Workflow/WorkflowForm/WorkFlowGraph/utils/mapGraph";
import { Box } from "@mui/material";
import {
  Background,
  BackgroundVariant,
  Controls,
  Edge,
  Node,
  NodeTypes,
  ReactFlow,
  useNodesInitialized,
  useReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useRef, useState } from "react";

const nodeTypes: NodeTypes = { workflow: StepNode };

type Props = { steps?: IStep[] };

export default function TicketGraph({ steps }: Props) {
  const [nodes, setNodes] = useState<Node<TGraphNode>[]>([]);
  const [edges, setEdges] = useState<Edge<TGraphEdge>[]>([]);

  useEffect(() => {
    let isActive = true;

    const { nodes, edges } = buildWorkflowGraph(steps);

    getCircularLayout(nodes, edges).then((layouted) => {
      if (!isActive) return;

      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    });

    return () => {
      isActive = false;
    };
  }, [steps]);

  return (
    <Box sx={{ height: "calc(100dvh - 210px)", flexGrow: 1, display: "flex" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        fitView
        nodesDraggable={false}
        deleteKeyCode={null}
        nodesConnectable={false}
        maxZoom={1}
      >
        <FitStepsView stepsCount={nodes.length} />
        <Box sx={{ color: "#000" }}>
          <Controls
            orientation="vertical"
            style={{ borderRadius: "8px", overflow: "hidden" }}
            showFitView={false}
            showInteractive={false}
            position="top-left"
          />
        </Box>
        <Background
          variant={BackgroundVariant.Dots}
          gap={20}
          size={4}
          color="#EBEBEB"
        />
      </ReactFlow>
    </Box>
  );
}

/** Keeps the whole steps chain in view whenever a step is added or removed */
function FitStepsView({ stepsCount }: { stepsCount: number }) {
  const { fitView } = useReactFlow();
  const nodesInitialized = useNodesInitialized();
  const fittedStepsCount = useRef<number | undefined>(undefined);

  useEffect(() => {
    if (!stepsCount || !nodesInitialized) return;
    if (fittedStepsCount.current === stepsCount) return;

    fittedStepsCount.current = stepsCount;
    fitView({ duration: 300, padding: 0.2, maxZoom: 1 });
  }, [fitView, nodesInitialized, stepsCount]);

  return null;
}
