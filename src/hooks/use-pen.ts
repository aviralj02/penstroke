import { useEffect, useRef, useState, type PointerEvent } from "react";
import { PAGE } from "@/constants/page";
import { keepInside } from "@/lib/ink/bounds";
import { pressureFromSpeed } from "@/lib/ink/pressure";
import type { Position } from "@/types/geometry";
import type { InkPoint, Stroke } from "@/types/ink";
import type { ActivePen, PenEvents, Settling } from "@/types/paper";

const SETTLE_MS = 260;

export function usePen({ onStart, onStroke, onPush }: PenEvents) {
  const [live, setLive] = useState<Stroke | null>(null);
  const [held, setHeld] = useState<Position | null>(null);
  const [settling, setSettling] = useState<Settling | null>(null);
  const active = useRef<ActivePen | null>(null);
  const penSeen = useRef(false);
  const nextId = useRef(0);
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function settle(id: number) {
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setSettling(null);
    const start = performance.now();
    const step = () => {
      const k = (performance.now() - start) / SETTLE_MS;
      if (k >= 1) return setSettling(null);
      setSettling({ id, k: 1 - (1 - k) ** 3 });
      frame.current = requestAnimationFrame(step);
    };
    setSettling({ id, k: 0 });
    frame.current = requestAnimationFrame(step);
  }

  function addSamples(event: PointerEvent<SVGSVGElement>) {
    const { stroke } = active.current!;
    const { points, startedAt, pen } = stroke;
    const box = event.currentTarget.getBoundingClientRect();
    const scale = PAGE.width / box.width;
    const place = (sample: { clientX: number; clientY: number }) =>
      keepInside((sample.clientX - box.left) * scale, (sample.clientY - box.top) * scale);
    const merged = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const sample of merged.length ? merged : [event.nativeEvent]) {
      const { x, y } = place(sample);
      const previous = points[points.length - 1] as InkPoint | undefined;
      if (previous && Math.hypot(x - previous.x, y - previous.y) < 1.2) continue;
      const t = Math.max(sample.timeStamp - startedAt, previous?.t ?? 0);
      const pressure = pen ? sample.pressure : previous ? pressureFromSpeed(previous, x, y, t) : 0.6;
      points.push({ x, y, pressure, t });
    }
    setLive({ ...stroke, points: [...points] });

    const nib = place(event);
    const x = box.left + nib.x / scale;
    const y = box.top + nib.y / scale;
    const outside =
      event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom;
    setHeld(outside && event.pointerType === "mouse" ? nib : null);
    onPush(x, y, outside ? event.clientX - x : 0, outside ? event.clientY - y : 0);
  }

  function handleDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return;
    const isPen = event.pointerType === "pen";
    if (isPen) penSeen.current = true;
    else if (event.pointerType === "touch" && penSeen.current) return;
    if (active.current && !(isPen && active.current.type === "touch")) return;

    event.currentTarget.setPointerCapture(event.pointerId);
    onStart();
    active.current = {
      pointerId: event.pointerId,
      type: event.pointerType,
      stroke: {
        id: nextId.current++,
        startedAt: event.timeStamp,
        pen: event.pointerType === "pen" && event.pressure > 0,
        points: [],
      },
    };
    addSamples(event);
  }

  function handleMove(event: PointerEvent<SVGSVGElement>) {
    if (active.current?.pointerId === event.pointerId) addSamples(event);
  }

  function finish(event: PointerEvent<SVGSVGElement>, keep: boolean) {
    if (active.current?.pointerId !== event.pointerId) return;
    const { stroke } = active.current;
    active.current = null;
    setLive(null);
    setHeld(null);
    onPush(0, 0, 0, 0);
    if (!keep) return;
    settle(stroke.id);
    onStroke(stroke);
  }

  return { live, held, settling, handleDown, handleMove, finish };
}
