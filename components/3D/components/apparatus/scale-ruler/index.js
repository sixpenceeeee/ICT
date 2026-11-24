// 独立 3D 仪器组件入口：毫米/厘米刻度直尺 (scale-ruler)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ScaleRuler } from "./component.js";

export const manifest = {
  "id": "scale-ruler",
  "exportName": "ScaleRuler",
  "zhName": "毫米/厘米刻度直尺",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Le",
  "author": "extracted",
  "description": "CanvasTexture 高清毫米/厘米分度直尺",
  "defaults": {
    "length": 3.4,
    "max": 50,
    "unit": "cm",
    "vertical": false,
    "reverse": false
  },
  "propsSchema": [
    {
      "key": "length",
      "type": "number",
      "default": 3.4,
      "desc": "几何长度"
    },
    {
      "key": "max",
      "type": "number",
      "default": 50,
      "desc": "最大刻度数值"
    },
    {
      "key": "unit",
      "type": "string",
      "default": "cm",
      "desc": "刻度单位"
    },
    {
      "key": "vertical",
      "type": "boolean",
      "default": false,
      "desc": "是否竖直放置"
    },
    {
      "key": "reverse",
      "type": "boolean",
      "default": false,
      "desc": "是否反向标注"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.3,
    2.4,
    4.1
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 42,
  "usedInExperiments": [
    "resistance-motion",
    "maxwell-wheel",
    "galileo-incline",
    "inertia-card",
    "inertia-cart",
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "action-reaction",
    "pulley-work",
    "prism-pressure",
    "equal-force-cut",
    "equal-pressure-cut",
    "liquid-pressure-demo",
    "shaped-vessels",
    "mirror-3d",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "piston-pump",
    "atmosphere",
    "inclined-plane",
    "pulley-efficiency",
    "lifting-work",
    "mirror",
    "buoyancy",
    "friction",
    "pressure",
    "vessels",
    "two-forces",
    "kinetic-energy",
    "pendulum",
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ScaleRuler, manifest, container, options);
}

export const Component = ScaleRuler;
export { ScaleRuler, Viewport3D };
export default ScaleRuler;
