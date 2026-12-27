export function blur(values: number[], sigma: number): number[] {
  const last = values.length - 1;
  const reach = Math.ceil(sigma * 3);
  const weights = Array.from({ length: reach + 1 }, (_, i) => Math.exp(-(i * i) / (2 * sigma * sigma)));
  const at = (i: number) =>
    i < 0
      ? 2 * values[0] - values[Math.min(-i, last)]
      : i > last
        ? 2 * values[last] - values[Math.max(2 * last - i, 0)]
        : values[i];
  return values.map((value, i) => {
    let sum = value;
    let total = 1;
    for (let j = 1; j <= reach; j++) {
      sum += (at(i - j) + at(i + j)) * weights[j];
      total += 2 * weights[j];
    }
    return sum / total;
  });
}
