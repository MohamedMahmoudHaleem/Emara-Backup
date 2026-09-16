import { Edge, Node } from "@xyflow/react";
import ELK from "elkjs/lib/elk.bundled.js";
import { TGraphEdge, TGraphNode } from "../types/graph.types";

const elk = new ELK();

export async function getCircularLayout(
  nodes: Node<TGraphNode>[],
  edges: Edge<TGraphEdge>[],
  options: Record<string, string> = {},
): Promise<{ nodes: Node<TGraphNode>[]; edges: Edge<TGraphEdge>[] }> {
  const graph = {
    id: "root",
    layoutOptions: {
      "elk.algorithm": "layered",
      "elk.direction": "DOWN",
      "elk.partitioning.activate": "true",
      "elk.layered.spacing.nodeNodeBetweenLayers": "50",
      ...options,
    },
    children: nodes.map((node) => ({
      id: node.id,
      width: 100,
      height: 100,
      layoutOptions: {
        ...(node.data?.level
          ? {
              "partitioning.partition": String(node.data.level),
            }
          : {}),
      },
    })),
    edges: edges.map((e) => ({
      id: e.id,
      sources: [e.source],
      targets: [e.target],
    })),
  };

  const layout: any = await elk.layout(graph);

  return {
    nodes: layout?.children?.map((n: any) => ({
      id: n.id,
      data: nodes.find((orig) => orig.id === n.id)?.data,
      position: { x: n.x, y: n.y },
      width: n.width,
      height: n.height,
      type: "department",
    })),
    edges,
  };
}
