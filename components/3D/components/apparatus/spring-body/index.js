import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SpringBody } from "./component.js";

export const manifest = {
  id: "spring-body", exportName: "SpringBody", zhName: "弹簧本体",
  category: "mechanics", categoryZh: "力学与测量", discipline: "physics",
  description: "只包含螺旋弹簧本体，不含铁架台、固定夹和配重球",
  defaults: { stretch: 0.35, radius: 0.16, coils: 14 },
  propsSchema: [
    { key: "stretch", type: "number", default: 0.35, desc: "弹簧伸长量" },
    { key: "radius", type: "number", default: 0.16, desc: "线圈半径" },
    { key: "coils", type: "number", default: 14, desc: "线圈数" }
  ], showBench: false, needsTime: false, entry: "./index.js", componentModule: "./component.js"
};

export function mount(container, options = {}) { return mountApparatus(SpringBody, manifest, container, options); }
export const Component = SpringBody;
export { SpringBody, Viewport3D };
export default SpringBody;
