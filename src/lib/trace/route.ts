import type { Graph, Point, RouteState, RouteStep, Step } from "@/types/trace";
import { distance, EM } from "./geometry";

const LIFT = 4.5;

export function routeOf({ nodes, edges, ends }: Graph): RouteStep[] {
  const lineOf = (step: Step) => {
    const { line } = edges[step >> 1];
    return step & 1 ? [...line].reverse() : line;
  };
  const steps = edges.flatMap((_, i) => [i * 2, i * 2 + 1]);
  const from = (step: Step) => (step & 1 ? edges[step >> 1].b : edges[step >> 1].a);
  const to = (step: Step) => from(step ^ 1);
  const leaving = steps.map((step) => {
    const line = lineOf(step);
    const reach = nodes[from(step)].reach;
    const near = line.find((p) => distance(p, line[0]) > reach) ?? line[0];
    const far = line.find((p) => distance(p, line[0]) > reach * 2.5 + 8) ?? line[line.length - 1];
    return Math.atan2(far[1] - near[1], far[0] - near[0]);
  });
  const turn = (a: Step, b: Step) => {
    const angle = Math.abs(leaving[a ^ 1] + Math.PI - leaving[b]) % (2 * Math.PI);
    return Math.min(angle, 2 * Math.PI - angle) / (Math.PI / 2);
  };

  const tips = nodes.map((_, i) => i).filter((i) => ends(i) === 1);
  const entry = tips.length ? tips.reduce((a, b) => (nodes[b].at[0] < nodes[a].at[0] ? b : a)) : -1;
  const exit = tips.length ? tips.reduce((a, b) => (nodes[b].at[0] > nodes[a].at[0] ? b : a)) : -1;
  const startCost = (step: Step) =>
    (ends(from(step)) === 1 ? 0 : 1) + (Math.cos(leaving[step]) + Math.sin(leaving[step]) < 0 ? 0.4 : 0);

  const all = 2 ** edges.length - 1;
  let queue: RouteState[] = steps.map((step) => ({
    step,
    done: 1 << (step >> 1),
    cost: startCost(step) + (entry < 0 || from(step) === entry ? 0 : 1.5),
    lift: true,
    back: null,
  }));
  const best = new Map<string, number>();
  let finished: RouteState | null = null;
  for (let round = 0; queue.length && round < edges.length * 3; round++) {
    const next: RouteState[] = [];
    for (const state of queue) {
      if (state.done === all) {
        const cost = state.cost + (exit < 0 || to(state.step) === exit ? 0 : 1);
        if (!finished || cost < finished.cost) finished = { ...state, cost };
        continue;
      }
      for (const step of steps) {
        const bit = 1 << (step >> 1);
        const again = !!(state.done & bit);
        const add = (cost: number, lift: boolean) => {
          const total = state.cost + cost;
          const done = state.done | bit;
          const key = `${done}/${step}`;
          if (total >= (best.get(key) ?? Infinity) || total >= (finished?.cost ?? Infinity)) return;
          best.set(key, total);
          next.push({ step, done, cost: total, lift, back: state });
        };
        if (from(step) === to(state.step)) {
          const reversing = step === (state.step ^ 1);
          const bend = reversing ? (ends(from(step)) === 1 ? 0.6 : 3) : turn(state.step, step) ** 2;
          add(bend + (again ? 0.4 + edges[step >> 1].length / (EM * 0.1) : 0), false);
        }
        if (!again) add(LIFT + startCost(step), true);
      }
    }
    const left = (s: RouteState) => edges.reduce((n, _, i) => n + (s.done & (1 << i) ? 0 : 1), 0);
    queue = next.sort((a, b) => a.cost + left(a) * 0.8 - b.cost - left(b) * 0.8).slice(0, 300);
  }
  const route: RouteState[] = [];
  for (let state: RouteState | null = finished; state; state = state.back) route.unshift(state);
  return route;
}

export function inOrder(strokes: Step[][], lineOf: (step: Step) => Point[]): Step[][] {
  const left = (stroke: Step[]) => Math.min(...stroke.flatMap((step) => lineOf(step).map((p) => p[0])));
  return strokes
    .map((steps) => ({ steps, left: left(steps) }))
    .sort((a, b) => a.left - b.left)
    .map(({ steps }, i) => {
      const [x, y] = lineOf(steps[0])[0];
      const [endX, endY] = lineOf(steps[steps.length - 1]).slice(-1)[0];
      return i > 0 && endX - x + endY - y < 0 ? [...steps].reverse().map((step) => step ^ 1) : steps;
    });
}
