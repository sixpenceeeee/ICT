// 独立 3D 仪器组件入口：汽油机模型 (combustion-engine-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CombustionEngineModel } from "./component.js";

export const manifest = {
  "id": "combustion-engine-model",
  "exportName": "CombustionEngineModel",
  "zhName": "汽油机模型",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "气缸剖视、活塞、连杆、曲轴、气门与火花塞组成的四冲程模型",
  "defaults": {
    "angle": 0.6,
    "running": true
  },
  "propsSchema": [
    {
      "key": "angle",
      "type": "number",
      "default": 0.6,
      "desc": "曲轴转角 (rad)"
    },
    {
      "key": "running",
      "type": "boolean",
      "default": true,
      "desc": "是否点火运转"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6545454545454545,
    1.6033766233766236,
    1.4025974025974026
  ],
  "target": [
    0,
    0.9892000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CombustionEngineModel, manifest, container, options);
}

export const Component = CombustionEngineModel;
export { CombustionEngineModel, Viewport3D };
export default CombustionEngineModel;
