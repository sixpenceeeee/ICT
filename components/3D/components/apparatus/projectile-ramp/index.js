// 独立 3D 仪器组件入口：平抛运动实验器 (projectile-ramp)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ProjectileRamp } from "./component.js";

export const manifest = {
  "id": "projectile-ramp",
  "exportName": "ProjectileRamp",
  "zhName": "平抛运动实验器",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "斜槽、可调高度支架、坐标记录板与重垂线",
  "defaults": {
    "height": 0.5,
    "ballAt": 0.65
  },
  "propsSchema": [
    {
      "key": "height",
      "type": "number",
      "default": 0.5,
      "desc": "释放高度 (m)"
    },
    {
      "key": "ballAt",
      "type": "number",
      "default": 0.65,
      "desc": "小球在斜槽上的位置 (0~1)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.850909090909091,
    1.9503896103896108,
    1.8233766233766235
  ],
  "target": [
    0,
    1.1556,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ProjectileRamp, manifest, container, options);
}

export const Component = ProjectileRamp;
export { ProjectileRamp, Viewport3D };
export default ProjectileRamp;
