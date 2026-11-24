// 独立 3D 仪器组件入口：护目镜 (safety-goggles)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SafetyGoggles } from "./component.js";

export const manifest = {
  "id": "safety-goggles",
  "exportName": "SafetyGoggles",
  "zhName": "护目镜",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一体透明镜片+黑色上下胶框+带透气孔侧护翼+向后微垂的弹性头带，平放台面",
  "defaults": {
    "vents": 4
  },
  "propsSchema": [
    {
      "key": "vents",
      "type": "number",
      "default": 4,
      "desc": "每侧透气孔数 0~6"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.32,
    1.215
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SafetyGoggles, manifest, container, options);
}

export const Component = SafetyGoggles;
export { SafetyGoggles, Viewport3D };
export default SafetyGoggles;
