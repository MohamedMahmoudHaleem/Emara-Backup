import { Edge, MarkerType, Node } from "@xyflow/react";
import { IWorkflow } from "../../workflow.type";
import { TGraphEdge, TGraphNode } from "../types/graph.types";

let edgeIndex = 0;

function traverseWorkflow(
  dept: IWorkflow,
  level: number,
  nodes: Node<TGraphNode>[],
  edges: Edge<TGraphEdge>[],
) {
  nodes.push({
    id: String(dept.id),
    type: "workflow",
    data: {
      id: String(dept.id),
      label: dept.name,
      size: dept.employees_count,
      color: level === 0 ? "#1976d2" : "#4caf50",
      level: String(level),
      workflow: dept,
    },
    width: 368,
    height: 250,
    position: { x: 0, y: 0 },
  });

  if (dept.children) {
    for (const child of dept.children) {
      edges.push({
        id: `e-${edgeIndex++}`,
        source: String(dept.id),
        target: String(child.id),
        type: "smoothstep",
        style: { stroke: "#D2D6DB", strokeWidth: 2 },
        markerEnd: {
          type: MarkerType.Arrow,
          color: "#D2D6DB",
          width: 16,
          height: 16,
          strokeWidth: 1.5,
        },
      });
      traverseWorkflow(child, level + 1, nodes, edges);
    }
  }
}

export function buildWorkflowGraph(workflow: IWorkflow): {
  nodes: Node<TGraphNode>[];
  edges: Edge<TGraphEdge>[];
} {
  edgeIndex = 0;
  const nodes: Node<TGraphNode>[] = [];
  const edges: Edge<TGraphEdge>[] = [];
  traverseWorkflow(workflow, 0, nodes, edges);
  return { nodes, edges };
}
