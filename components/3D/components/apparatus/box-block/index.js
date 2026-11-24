// 独立 3D 仪器组件入口：方柱 / 木块原语 (box-block)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BoxBlock } from "./component.js";

export const manifest = {
  "id": "box-block",
  "exportName": "BoxBlock",
  "zhName": "方柱 / 木块原语",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "Ve",
  "author": "extracted",
  "description": "支持阴影投射与接收的直角标准立方体原语",
  "defaults": {
    "size": [
      0.8,
      0.5,
      0.6
    ],
    "color": "#9c7b56"
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "vec3",
      "default": [
        0.8,
        0.5,
        0.6
      ],
      "desc": "长宽高"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#9c7b56",
      "desc": "表面颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.1,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 27,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction",
    "action-reaction",
    "pulley-work",
    "household-current",
    "elastic-incline",
    "lever-equilibrium",
    "pulley-comparison",
    "pulley-block",
    "horizontal-fixed",
    "horizontal-moving",
    "solenoid",
    "circuit",
    "lamp-power",
    "inclined-plane",
    "pulley-efficiency",
    "lifting-work",
    "balance",
    "buoyancy",
    "friction",
    "two-forces",
    "solid-pressure",
    "kinetic-energy",
    "pendulum",
    "lever"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BoxBlock, manifest, container, options);
}

export const Component = BoxBlock;
export { BoxBlock, Viewport3D };
export default BoxBlock;
