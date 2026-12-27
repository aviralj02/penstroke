const SLIDE = 12;

export function swapLabels(text: HTMLElement, leaving: HTMLElement, old: string, dx: number, dy: number) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const across = Math.abs(dx) > Math.abs(dy);
  const by = (sign: number) =>
    across ? `${sign * Math.sign(dx) * SLIDE}px 0` : `0 ${sign * Math.sign(dy) * SLIDE}px`;
  const timing = { duration: 250, easing: "cubic-bezier(0.22, 1, 0.36, 1)" };
  for (const node of [text, leaving]) node.getAnimations().forEach((animation) => animation.cancel());
  leaving.textContent = old;
  leaving.animate({ opacity: [1, 0], translate: ["0 0", by(1)] }, timing);
  text.animate({ opacity: [0, 1], translate: [by(-1), "0 0"] }, timing);
}
