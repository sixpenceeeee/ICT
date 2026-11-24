import { Po, j } from "../../_shared/runtime.js";

export function OverlayPlot({ at = [0, 0, 0], rotation = [0, 0, 0], scale = 1, title = "U - I 伏安特性", axes = ["U / V","I / A"], range = [0,6,0,0.6], traces = [{"label":"实测曲线","color":"#7fd1ff","points":[[0,0],[1.5,0.15],[3,0.3],[4.5,0.45],[6,0.6]]}], ...rest }) {
  const innerProps = { ...rest, title, axes, range, traces };
  return j.createElement(
    "group",
    { position: at, rotation, scale },
    j.createElement(Po, innerProps)
  );
}

export const Component = OverlayPlot;
export default OverlayPlot;
