// 独立 3D 仪器组件入口：液体压强金属膜盒探头 (u-tube-pressure-probe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { UTubePressureProbe } from "./component.js";

export const manifest = {
  "id": "u-tube-pressure-probe",
  "exportName": "UTubePressureProbe",
  "zhName": "液体压强金属膜盒探头",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "Ac",
  "author": "extracted",
  "description": "含黄铜膜盒探头、密封橡皮膜与导压透明胶管的微小压强计探头组件（源自 pressure）",
  "defaults": {
    "orientation": 0
  },
  "propsSchema": [
    {
      "key": "orientation",
      "type": "number",
      "default": 0,
      "desc": "橡皮膜探头朝向角（度）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "pressure"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(UTubePressureProbe, manifest, container, options);
}

export const Component = UTubePressureProbe;
export { UTubePressureProbe, Viewport3D };
export default UTubePressureProbe;
