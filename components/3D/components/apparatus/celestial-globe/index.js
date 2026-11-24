// 独立 3D 仪器组件入口：天球仪 (celestial-globe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CelestialGlobe } from "./component.js";

export const manifest = {
  "id": "celestial-globe",
  "exportName": "CelestialGlobe",
  "zhName": "天球仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "天球、子午圈、地平圈与支架",
  "defaults": {
    "tilt": 0.4
  },
  "propsSchema": [
    {
      "key": "tilt",
      "type": "number",
      "default": 0.4,
      "desc": "天球倾角 (rad)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.9409090909090908,
    2.146103896103896,
    2.0162337662337664
  ],
  "target": [
    0,
    1.27,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CelestialGlobe, manifest, container, options);
}

export const Component = CelestialGlobe;
export { CelestialGlobe, Viewport3D };
export default CelestialGlobe;
