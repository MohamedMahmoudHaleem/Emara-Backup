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
import { IDepartment } from "../department.type";
import DepartmentNode from "./components/DepartmentNode";
import { getCircularLayout } from "./utils/elkLayout";
import { buildDepartmentGraph } from "./utils/mapGraph";
import { TGraphEdge, TGraphNode } from "./types/graph.types";

const nodeTypes: NodeTypes = { department: DepartmentNode };

type Props = { department: IDepartment };

export default function DepartmentGraph({ department }: Props) {
  const [nodes, setNodes] = useState<Node<TGraphNode>[]>([]);
  const [edges, setEdges] = useState<Edge<TGraphEdge>[]>([]);

  useEffect(() => {
    if (!department) return;

    const { nodes, edges } = buildDepartmentGraph(department);

    getCircularLayout(nodes, edges).then((layouted) => {
      setNodes(layouted.nodes);
      setEdges(layouted.edges);
    });
  }, [department]);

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
        maxZoom={1.5}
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
