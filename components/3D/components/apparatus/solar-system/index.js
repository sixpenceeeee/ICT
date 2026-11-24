// 独立 3D 仪器组件入口：太阳系模型 (solar-system)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SolarSystem } from "./component.js";

export const manifest = {
  "id": "solar-system",
  "exportName": "SolarSystem",
  "zhName": "太阳系模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "太阳与八大行星轨道模型（轨道半径可缩放）",
  "defaults": {
    "spread": 1
  },
  "propsSchema": [
    {
      "key": "spread",
      "type": "number",
      "default": 1,
      "desc": "轨道展开倍率 (0.5~1.4)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.3727272727272726,
    3.33974025974026,
    5.084415584415584
  ],
  "target": [
    0,
    1.0932,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SolarSystem, manifest, container, options);
}

export const Component = SolarSystem;
export { SolarSystem, Viewport3D };
export default SolarSystem;
