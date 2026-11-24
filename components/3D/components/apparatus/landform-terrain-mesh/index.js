// 独立 3D 仪器组件入口：连续函数山地地形地貌块 (landform-terrain-mesh)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LandformTerrainMesh } from "./component.js";

export const manifest = {
  "id": "landform-terrain-mesh",
  "exportName": "LandformTerrainMesh",
  "zhName": "连续函数山地地形地貌块",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "hp",
  "author": "extracted",
  "description": "按二维高程函数实时生山体剖面、地表法线凹凸纹理与基岩剖面的地形沙盘原语",
  "defaults": {
    "shade": 0.65
  },
  "propsSchema": [
    {
      "key": "shade",
      "type": "number",
      "default": 0.65,
      "desc": "植被绿化着色深浅因子"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    5.5,
    4.8,
    9
  ],
  "target": [
    0,
    0.8,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "geo-alluvial-fan",
    "geo-groundwater"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LandformTerrainMesh, manifest, container, options);
}

export const Component = LandformTerrainMesh;
export { LandformTerrainMesh, Viewport3D };
export default LandformTerrainMesh;
