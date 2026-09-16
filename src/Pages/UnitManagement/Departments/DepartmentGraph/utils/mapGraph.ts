import { Edge, Node } from "@xyflow/react";
import { TGraphEdge, TGraphNode } from "../types/graph.types";

export function mapRawToReactFlowNodes(
  rawNodes: TGraphNode[]
): Node<TGraphNode>[] {
  return rawNodes.map((n) => ({
    id: n.id,
    type: "graph",
    data: { ...n },
    width: 100,
    height: 100,
    position: { x: 0, y: 0 },
  }));
}

export function mapRawToReactFlowEdges(
  rawEdges: TGraphEdge[]
): Edge<TGraphEdge>[] {
  return rawEdges.map((e, index) => ({
    id: `e-${index}`,
    source: e.source,
    target: e.target,
    // type: e.type,
    style: { stroke: "#999" },
  }));
}
