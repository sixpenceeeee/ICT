// 独立 3D 仪器组件入口：恒温水浴锅 (water-bath)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WaterBath } from "./component.js";

export const manifest = {
  "id": "water-bath",
  "exportName": "WaterBath",
  "zhName": "恒温水浴锅",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "水浴锅、试管孔、温控旋钮与温度计",
  "defaults": {
    "temperature": 60
  },
  "propsSchema": [
    {
      "key": "temperature",
      "type": "number",
      "default": 60,
      "desc": "设定温度 (°C)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.52,
    1.215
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
  return mountApparatus(WaterBath, manifest, container, options);
}

export const Component = WaterBath;
export { WaterBath, Viewport3D };
export default WaterBath;
