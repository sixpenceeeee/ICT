import { $r, j } from "../../_shared/runtime.js";

export function DraggableHandle({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, label = "左右拖动手柄", value = 0, min = -10, max = 10, step = 1, axis = "x", ...rest }) {
  const innerProps = { ...rest, at: [0, 0.32, 0], label, value, min, max, step, axis, onChange: rest.onChange || (() => {}), drag: rest.drag || (() => {}) };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement($r, innerProps)
  );
}

export const Component = DraggableHandle;
export default DraggableHandle;
