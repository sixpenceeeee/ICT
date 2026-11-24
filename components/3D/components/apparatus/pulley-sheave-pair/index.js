// 独立 3D 仪器组件入口：双框滚轮定/动滑轮 (pulley-sheave-pair)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PulleySheavePair } from "./component.js";

export const manifest = {
  "id": "pulley-sheave-pair",
  "exportName": "PulleySheavePair",
  "zhName": "双框滚轮定/动滑轮",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "jf",
  "author": "extracted",
  "description": "带径向轮辐、保护框双吊杆与金属轴承轴的高细节定/动滑轮",
  "defaults": {
    "angle": 0.4,
    "moving": false
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.4,
      "desc": "滑轮旋转角"
    },
    {
      "key": "moving",
      "type": "boolean",
      "default": false,
      "desc": "true 为下垂动滑轮 / false 为上挂定滑轮"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.8,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.25,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "pulley-comparison"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PulleySheavePair, manifest, container, options);
}

export const Component = PulleySheavePair;
export { PulleySheavePair, Viewport3D };
export default PulleySheavePair;
