// 独立 3D 仪器组件入口：锥形瓶 (conical-flask)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ConicalFlask } from "./component.js";

export const manifest = {
  "id": "conical-flask",
  "exportName": "ConicalFlask",
  "zhName": "锥形瓶",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Xo",
  "author": "extracted",
  "description": "标准埃伦迈耶锥形瓶，带窄瓶颈磨砂口与液面显示",
  "defaults": {
    "fill": 0.55,
    "color": "#9cc4d1"
  },
  "propsSchema": [
    {
      "key": "fill",
      "type": "number",
      "default": 0.55,
      "desc": "溶液填充比例 0~1"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#9cc4d1",
      "desc": "溶液颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.3,
    4
  ],
  "target": [
    0,
    1.3,
    0
  ],
  "usedInCount": 8,
  "usedInExperiments": [
    "chem-co2",
    "chem-extinguisher",
    "chem-lime-aging",
    "chem-hydrogen-peroxide",
    "chem-carbon-sulfuric",
    "chem-airtightness",
    "chem-co2-funnel",
    "chem-hydrogen-water"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ConicalFlask, manifest, container, options);
}

export const Component = ConicalFlask;
export { ConicalFlask, Viewport3D };
export default ConicalFlask;
