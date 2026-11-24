// 独立 3D 仪器组件入口：冰水冷凝皿（蒸发皿盖） (sublimation-dish)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SublimationDish } from "./component.js";

export const manifest = {
  "id": "sublimation-dish",
  "exportName": "SublimationDish",
  "zhName": "冰水冷凝皿（蒸发皿盖）",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Uj",
  "author": "extracted",
  "description": "覆于烧杯上方冷却凝华的半球透明玻璃蒸发皿（支持冰块显隐开关）",
  "defaults": {
    "ice": true
  },
  "propsSchema": [
    {
      "key": "ice",
      "type": "boolean",
      "default": true,
      "desc": "皿内是否放置冷敷冰块（点击切换）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": "ice",
  "camera": [
    1.9,
    2.2,
    3.8
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "chem-iodine-sublimation"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SublimationDish, manifest, container, options);
}

export const Component = SublimationDish;
export { SublimationDish, Viewport3D };
export default SublimationDish;
