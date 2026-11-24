import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Pointer } from "./component.js";
export const manifest = { id: "pointer", exportName: "Pointer", zhName: "实验指针", category: "mechanics", categoryZh: "力学与测量", discipline: "physics", description: "固定在弹簧下端并指向刻度尺的水平红色指针", defaults: {}, propsSchema: [], showBench: false, needsTime: false, entry: "./index.js", componentModule: "./component.js" };
export function mount(container, options = {}) { return mountApparatus(Pointer, manifest, container, options); }
export const Component = Pointer;
export { Pointer, Viewport3D };
export default Pointer;
