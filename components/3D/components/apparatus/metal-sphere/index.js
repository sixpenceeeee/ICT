// 独立 3D 仪器组件入口：实验金属小球 (metal-sphere)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MetalSphere } from "./component.js";

export const manifest = {
  "id": "metal-sphere",
  "exportName": "MetalSphere",
  "zhName": "实验金属小球",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "$d",
  "author": "extracted",
  "description": "用于平抛、碰撞、自由落体或摆球测试的高反光钢球原语",
  "defaults": {
    "color": "#b7c4cc",
    "r": 0.22,
    "metalness": 0.87
  },
  "propsSchema": [
    {
      "key": "r",
      "type": "number",
      "default": 0.22,
      "desc": "球体半径"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#b7c4cc",
      "desc": "金属颜色"
    },
    {
      "key": "metalness",
      "type": "number",
      "default": 0.87,
      "desc": "金属度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "high-phys-energy",
    "high-phys-projectile"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MetalSphere, manifest, container, options);
}

export const Component = MetalSphere;
export { MetalSphere, Viewport3D };
export default MetalSphere;
