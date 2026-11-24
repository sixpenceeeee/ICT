// 独立 3D 仪器组件入口：物理实验台容器 (physics-lab-bench)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PhysicsLabBench } from "./component.js";

export const manifest = {
  "id": "physics-lab-bench",
  "exportName": "PhysicsLabBench",
  "zhName": "物理实验台容器",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Co",
  "author": "extracted",
  "description": "自带桌面基准偏移坐标系的物理实验室工作台外壳",
  "defaults": {
    "width": 6.4,
    "depth": 3
  },
  "propsSchema": [
    {
      "key": "width",
      "type": "number",
      "default": 6.4,
      "desc": "物理台宽度"
    },
    {
      "key": "depth",
      "type": "number",
      "default": 3,
      "desc": "物理台深度"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    4.5,
    3.4,
    7.2
  ],
  "target": [
    0,
    0.4,
    0
  ],
  "usedInCount": 10,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PhysicsLabBench, manifest, container, options);
}

export const Component = PhysicsLabBench;
export { PhysicsLabBench, Viewport3D };
export default PhysicsLabBench;
