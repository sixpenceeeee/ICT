// 独立 3D 仪器组件入口：地球内部构造模型 (earth-interior-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { EarthInteriorModel } from "./component.js";

export const manifest = {
  "id": "earth-interior-model",
  "exportName": "EarthInteriorModel",
  "zhName": "地球内部构造模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "1/4剖切球：蓝绿地表壳带绿地斑块、黄橙地幔、红外地核、亮红内核，剖面同心圈层着色并附层位标牌",
  "defaults": {
    "cut": true
  },
  "propsSchema": [
    {
      "key": "cut",
      "type": "boolean",
      "default": true,
      "desc": "是否显示1/4剖切与圈层断面（否时为完整地球）"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6021818181818182,
    1.6435064935064936,
    1.2903896103896104
  ],
  "target": [
    0,
    1.0828,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(EarthInteriorModel, manifest, container, options);
}

export const Component = EarthInteriorModel;
export { EarthInteriorModel, Viewport3D };
export default EarthInteriorModel;
