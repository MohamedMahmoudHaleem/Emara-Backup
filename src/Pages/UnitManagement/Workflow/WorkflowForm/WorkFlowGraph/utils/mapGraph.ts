import { Edge, MarkerType, Node } from "@xyflow/react";
import { IStep, TGraphEdge, TGraphNode } from "../types/graph.types";

export const getStepNodeId = (index: number) => `step-${index}`;

export function buildWorkflowGraph(steps: IStep[] = []): {
  nodes: Node<TGraphNode>[];
  edges: Edge<TGraphEdge>[];
} {
  const nodes: Node<TGraphNode>[] = steps.map((step, index) => ({
    id: getStepNodeId(index),
    type: "workflow",
    position: { x: 0, y: 0 },
    width: 250,
    height: 250,
    data: { step, index },
  }));

  // every step is connected to the next one
  const edges: Edge<TGraphEdge>[] = steps.slice(0, -1).map((_, index) => ({
    id: `${getStepNodeId(index)}-${getStepNodeId(index + 1)}`,
    source: getStepNodeId(index),
    target: getStepNodeId(index + 1),
    type: "smoothstep",
    data: { fromIndex: index, toIndex: index + 1 },
    style: { stroke: "#D2D6DB", strokeWidth: 2 },
    markerEnd: {
      type: MarkerType.Arrow,
      color: "#D2D6DB",
      width: 16,
      height: 16,
      strokeWidth: 1.5,
    },
  }));

  return { nodes, edges };
}
