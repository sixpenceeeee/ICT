import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SuspensionLine } from "./component.js";

export const manifest = {
  id: "suspension-line", exportName: "SuspensionLine", zhName: "悬挂细线",
  category: "mechanics", categoryZh: "力学实验器材", discipline: "physics",
  sourceSymbol: "SuspensionLine", author: "native",
  description: "连接弹簧测力计与金属块的独立悬挂细线，带上下连接环",
  defaults: { length: 0.55, radius: 0.012 },
  propsSchema: [{ key: "length", type: "number", default: 0.55, desc: "细线长度" }, { key: "radius", type: "number", default: 0.012, desc: "细线半径" }],
  showBench: false, needsTime: false, interactiveToggle: null,
  camera: [1.8, 0.7, 3.2], target: [0, -0.25, 0], usedInCount: 1,
  usedInExperiments: ["physics-buoyancy"], entry: "./index.js", componentModule: "./component.js"
};

export function mount(container, options = {}) { return mountApparatus(SuspensionLine, manifest, container, options); }
export const Component = SuspensionLine;
export { SuspensionLine, Viewport3D };
export default SuspensionLine;
