import type { Crossing, Point } from "@/types/trace";

export function fill(polygons: Point[][], width: number, height: number) {
  const grid = new Uint8Array(width * height);
  for (let y = 0; y < height; y++) {
    const crossings: Crossing[] = [];
    for (const polygon of polygons) {
      for (let i = 0; i < polygon.length; i++) {
        const [ax, ay] = polygon[i];
        const [bx, by] = polygon[(i + 1) % polygon.length];
        if (ay <= y + 0.5 === by <= y + 0.5) continue;
        crossings.push({ x: ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax), turn: by > ay ? 1 : -1 });
      }
    }
    crossings.sort((a, b) => a.x - b.x);
    let winding = 0;
    crossings.forEach(({ x, turn }, i) => {
      winding += turn;
      if (winding === 0 || i === crossings.length - 1) return;
      for (let px = Math.ceil(x - 0.5); px < crossings[i + 1].x - 0.5; px++) grid[y * width + px] = 1;
    });
  }
  return grid;
}

export function depthOf(grid: Uint8Array, width: number, height: number) {
  const depth = new Float32Array(grid.length);
  for (let x = 0; x < width; x++) {
    let run = 0;
    for (let y = 0; y < height; y++) depth[y * width + x] = run = grid[y * width + x] ? run + 1 : 0;
    run = 0;
    for (let y = height - 1; y >= 0; y--) {
      run = grid[y * width + x] ? run + 1 : 0;
      depth[y * width + x] = Math.min(depth[y * width + x], run);
    }
  }
  const row = new Float32Array(width);
  for (let y = 0; y < height; y++) {
    row.set(depth.subarray(y * width, (y + 1) * width));
    for (let x = 0; x < width; x++) {
      let best = row[x];
      for (let j = 1; j < best; j++) best = Math.min(best, Math.hypot(j, row[x - j] ?? 0), Math.hypot(j, row[x + j] ?? 0));
      depth[y * width + x] = best;
    }
  }
  return depth;
}

export function thin(source: Uint8Array, width: number) {
  const grid = source.slice();
  const ring = [-width, -width + 1, 1, width + 1, width, width - 1, -1, -width - 1];
  let ink = Array.from(grid.keys()).filter((i) => grid[i]);
  for (let changed = true; changed; ) {
    changed = false;
    for (const side of [0, 1]) {
      const gone = ink.filter((i) => {
        const p = ring.map((o) => grid[i + o]);
        const count = p.reduce((a, b) => a + b, 0);
        if (count < 2 || count > 6) return false;
        if (p.filter((v, j) => !v && p[(j + 1) % 8]).length !== 1) return false;
        const [n, , e, , s, , w] = p;
        return side ? !(n && e && w) && !(n && s && w) : !(n && e && s) && !(e && s && w);
      });
      for (const i of gone) grid[i] = 0;
      if (gone.length) changed = true;
      ink = ink.filter((i) => grid[i]);
    }
  }
  for (const i of ink) {
    const p = ring.map((o) => grid[i + o]);
    if (p.reduce((a, b) => a + b, 0) < 2 || (p[0] && p[2] && p[4] && p[6])) continue;
    const groups = p.filter((v, j) => {
      if (!v) return false;
      const before = p[(j + 7) % 8] || (j % 2 === 0 && p[(j + 6) % 8]);
      return !before;
    }).length;
    if (groups === 1) grid[i] = 0;
  }
  return { grid, ring, ink: ink.filter((i) => grid[i]) };
}

export function labelsOf(grid: Uint8Array, ring: number[]) {
  const labels = new Uint8Array(grid.length);
  let count = 0;
  grid.forEach((on, start) => {
    if (!on || labels[start]) return;
    count++;
    const queue = [start];
    labels[start] = count;
    for (let i = queue.pop(); i !== undefined; i = queue.pop()) {
      for (const o of ring) {
        if (!grid[i + o] || labels[i + o]) continue;
        labels[i + o] = count;
        queue.push(i + o);
      }
    }
  });
  return { labels, count };
}
