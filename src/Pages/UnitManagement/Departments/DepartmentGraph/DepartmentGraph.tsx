import { Box } from "@mui/material";
import {
  Background,
  BackgroundVariant,
  Controls,
  Edge,
  Node,
  ReactFlow,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useEffect, useState } from "react";
import { IDepartment } from "../department.type";
import { getCircularLayout } from "./utils/elkLayout";
import { TGraphEdge, TGraphNode } from "./types/graph.types";

type Props = { department: IDepartment };

export default function DepartmentGraph({ department }: Props) {
  const [nodes, setNodes] = useState<Node<TGraphNode>[]>([]);
  const [edges, setEdges] = useState<Edge<TGraphEdge>[]>([]);

  useEffect(() => {
    getCircularLayout([], []).then((layouted) => {
      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    });
  }, []);

  return (
    <Box sx={{ height: "calc(100dvh - 210px)", flexGrow: 1, display: "flex" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        nodesDraggable={false}
        deleteKeyCode={null}
        nodesConnectable={false}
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
        <Background variant={BackgroundVariant.Dots} gap={20} size={2} />
      </ReactFlow>
    </Box>
  );
}
