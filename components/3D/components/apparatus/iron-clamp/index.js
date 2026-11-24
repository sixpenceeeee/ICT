import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { IronClamp } from "./component.js";
export const manifest = { id: "iron-clamp", exportName: "IronClamp", zhName: "铁夹", category: "mechanics", categoryZh: "力学与测量", discipline: "physics", description: "用于铁架台横杆固定弹簧或刻度尺的独立铁夹", defaults: {}, propsSchema: [], showBench: false, needsTime: false, entry: "./index.js", componentModule: "./component.js" };
export function mount(container, options = {}) { return mountApparatus(IronClamp, manifest, container, options); }
export const Component = IronClamp;
export { IronClamp, Viewport3D };
export default IronClamp;
