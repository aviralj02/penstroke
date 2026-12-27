import type { Edge, Graph, GraphNode, Point } from "@/types/trace";
import { distance } from "./geometry";

export function graphOf(ink: number[], grid: Uint8Array, ring: number[], width: number, depth: Float32Array): Graph {
  const at = (i: number): Point => [i % width, Math.floor(i / width)];
  const near = (i: number) => ring.map((o) => i + o).filter((j) => grid[j]);
  const nodeOf = new Map<number, number>();
  const nodes: GraphNode[] = [];
  const addNode = (pixels: number[]) => {
    const points = pixels.map(at);
    const mean = (axis: 0 | 1) => points.reduce((sum, p) => sum + p[axis], 0) / points.length;
    pixels.forEach((i) => nodeOf.set(i, nodes.length));
    nodes.push({ at: [mean(0), mean(1)], reach: Math.max(...pixels.map((i) => depth[i])) });
  };
  for (const start of ink) {
    if (nodeOf.has(start) || near(start).length === 2) continue;
    if (near(start).length < 2) {
      addNode([start]);
      continue;
    }
    const cluster = new Set([start]);
    for (const i of cluster) for (const j of near(i)) if (near(j).length > 2) cluster.add(j);
    addNode([...cluster]);
  }
  if (!nodes.length) addNode([ink[0]]);

  let edges: Edge[] = [];
  const seen = new Set<number>();
  for (const [pixel, a] of nodeOf) {
    for (const first of near(pixel)) {
      if (nodeOf.get(first) === a || seen.has(first)) continue;
      const line = [nodes[a].at];
      let previous = pixel;
      let i = first;
      while (!nodeOf.has(i)) {
        seen.add(i);
        line.push(at(i));
        const next = near(i).find((j) => j !== previous && !(nodeOf.get(j) === a && line.length === 2));
        if (next === undefined) break;
        previous = i;
        i = next;
      }
      const b = nodeOf.get(i) ?? a;
      if (line.length === 1 && b < a) continue;
      line.push(nodes[b].at);
      const length = line.reduce((sum, p, j) => (j ? sum + distance(line[j - 1], p) : 0), 0);
      edges.push({ a, b, line, length });
    }
  }

  const ends = (node: number) => edges.reduce((sum, e) => sum + +(e.a === node) + +(e.b === node), 0);
  for (let found = true; found; ) {
    found = false;
    for (const edge of [...edges].sort((p, q) => p.length - q.length)) {
      const free = [edge.a, edge.b].filter((node) => ends(node) === 1);
      const reach = Math.max(nodes[edge.a].reach, nodes[edge.b].reach);
      if (free.length === 1 && edges.length > 1 && edge.length < reach * 1.5 + 2) {
        edges = edges.filter((e) => e !== edge);
        found = true;
        break;
      }
      if (free.length === 0 && edge.a !== edge.b && edge.length < reach * 1.6 + 2) {
        const [p, q] = [nodes[edge.a].at, nodes[edge.b].at];
        nodes[edge.a].at = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
        nodes[edge.a].reach = reach;
        edges = edges
          .filter((e) => e !== edge)
          .map((e) => ({ ...e, a: e.a === edge.b ? edge.a : e.a, b: e.b === edge.b ? edge.a : e.b }));
        found = true;
        break;
      }
    }
  }
  return { nodes, edges, ends };
}
