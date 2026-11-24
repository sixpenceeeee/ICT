// 独立 3D 仪器组件入口：流水地貌模型 (fluvial-landform-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FluvialLandformModel } from "./component.js";

export const manifest = {
  "id": "fluvial-landform-model",
  "exportName": "FluvialLandformModel",
  "zhName": "流水地貌模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "长条底板串联上游V形峡谷、中游蛇曲点坝、下游冲积扇与三角洲，蓝色河道蜿蜒入海，红色指示针高亮河段",
  "defaults": {
    "stage": 1
  },
  "propsSchema": [
    {
      "key": "stage",
      "type": "number",
      "default": 1,
      "desc": "高亮河段（0峡谷/1蛇曲/2冲积扇三角洲）"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.1454545454545453,
    2.050909090909091,
    2.4545454545454546
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FluvialLandformModel, manifest, container, options);
}

export const Component = FluvialLandformModel;
export { FluvialLandformModel, Viewport3D };
export default FluvialLandformModel;
