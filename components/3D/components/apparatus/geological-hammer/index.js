// 独立 3D 仪器组件入口：地质锤 (geological-hammer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { GeologicalHammer } from "./component.js";

export const manifest = {
  "id": "geological-hammer",
  "exportName": "GeologicalHammer",
  "zhName": "地质锤",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "一头平敲击面一头尖锥的钢头地质锤，木柄带皮条缠箍斜放台面，柄眼销钉与钢楔细节",
  "defaults": {
    "style": "pick"
  },
  "propsSchema": [
    {
      "key": "style",
      "type": "string",
      "default": "pick",
      "desc": "锤头形式：pick 尖头 / chisel 扁刃"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.3450000000000002,
    1.215
  ],
  "target": [
    0,
    0.8072,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(GeologicalHammer, manifest, container, options);
}

export const Component = GeologicalHammer;
export { GeologicalHammer, Viewport3D };
export default GeologicalHammer;
