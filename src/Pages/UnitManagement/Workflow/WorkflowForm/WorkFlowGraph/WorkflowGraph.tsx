import { Box } from "@mui/material";
import {
  Background,
  BackgroundVariant,
  Controls,
  Edge,
  Node,
  NodeTypes,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useState } from "react";
import WorkflowNode from "./components/WorkflowNode";
import { getCircularLayout } from "./utils/elkLayout";
import { buildWorkflowGraph } from "./utils/mapGraph";
import { TGraphEdge, TGraphNode } from "./types/graph.types";
import { IWorkflow } from "../../workflow.type";

const nodeTypes: NodeTypes = { workflow: WorkflowNode };

type Props = { workflow?: IWorkflow };

export default function WorkflowGraph({ workflow }: Props) {
  const [nodes, setNodes] = useState<Node<TGraphNode>[]>([]);
  const [edges, setEdges] = useState<Edge<TGraphEdge>[]>([]);

  useEffect(() => {
    if (!workflow) return;

    const { nodes, edges } = buildWorkflowGraph(workflow);

    getCircularLayout(nodes, edges).then((layouted) => {
      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    });
  }, [workflow]);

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
