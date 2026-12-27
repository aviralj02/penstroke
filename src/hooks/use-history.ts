import { useReducer } from "react";
import type { Stroke } from "@/types/ink";
import type { HistoryAction, HistoryState } from "@/types/history";

function reducer(state: HistoryState, action: HistoryAction): HistoryState {
  const { past, strokes, future } = state;
  const change = (next: Stroke[]) => ({ past: [...past, strokes], strokes: next, future: [] });
  switch (action.type) {
    case "add":
      return change([...strokes, action.stroke]);
    case "clear":
      return strokes.length ? change([]) : state;
    case "undo":
      return past.length
        ? { past: past.slice(0, -1), strokes: past[past.length - 1], future: [strokes, ...future] }
        : state;
    case "redo":
      return future.length
        ? { past: [...past, strokes], strokes: future[0], future: future.slice(1) }
        : state;
  }
}

export function useHistory() {
  const [state, dispatch] = useReducer(reducer, { past: [], strokes: [], future: [] });
  return {
    strokes: state.strokes,
    canUndo: state.past.length > 0,
    canRedo: state.future.length > 0,
    dispatch,
  };
}
