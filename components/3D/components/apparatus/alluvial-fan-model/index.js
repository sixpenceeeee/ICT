// 独立 3D 仪器组件入口：山前冲积扇河谷沉积地貌模型 (alluvial-fan-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AlluvialFanModel } from "./component.js";

export const manifest = {
  "id": "alluvial-fan-model",
  "exportName": "AlluvialFanModel",
  "zhName": "山前冲积扇河谷沉积地貌模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "LabBench",
  "author": "extracted",
  "description": "含高耸分水岭峡谷、山麓扇顶散流分叉河道与扇缘沉积砾石粒序的三维冲积扇模型",
  "defaults": {
    "supply": 60,
    "slope": 12
  },
  "propsSchema": [
    {
      "key": "supply",
      "type": "number",
      "default": 60,
      "desc": "山区物源泥沙供输量"
    },
    {
      "key": "slope",
      "type": "number",
      "default": 12,
      "desc": "河谷山口坡降"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    -0.3,
    4.6,
    12.2
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-alluvial-fan"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AlluvialFanModel, manifest, container, options);
}

export const Component = AlluvialFanModel;
export { AlluvialFanModel, Viewport3D };
export default AlluvialFanModel;
