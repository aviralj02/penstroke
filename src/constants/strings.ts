export const LINES = [
  { id: "left", vertical: true, outward: -1, place: "left-[calc(50%-var(--pad-w)/2)]", delay: 0 },
  { id: "top", vertical: false, outward: -1, place: "top-(--pad-top)", delay: 90 },
  { id: "right", vertical: true, outward: 1, place: "left-[calc(50%+var(--pad-w)/2)]", delay: 180 },
  { id: "bottom", vertical: false, outward: 1, place: "top-[calc(var(--pad-top)+var(--pad-h))]", delay: 270 },
];

export const ACROSS = "left-0 h-20 w-full -translate-y-1/2";
export const BOTTOM = LINES[3];
