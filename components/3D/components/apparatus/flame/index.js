// 独立 3D 仪器组件入口：三层发光动态火焰 (flame)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Flame } from "./component.js";

export const manifest = {
  "id": "flame",
  "exportName": "Flame",
  "zhName": "三层发光动态火焰",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": "Ar",
  "author": "extracted",
  "description": "实时呼吸闪烁的焰心、内焰、外焰与橙黄色点光源照明组件",
  "defaults": {
    "on": true,
    "size": 1.5
  },
  "propsSchema": [
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否点亮"
    },
    {
      "key": "size",
      "type": "number",
      "default": 1.5,
      "desc": "火焰尺寸缩放"
    }
  ],
  "showBench": true,
  "needsTime": true,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 15,
  "usedInExperiments": [
    "chem-oxygen",
    "chem-iron-burn",
    "chem-dust",
    "chem-reduction",
    "chem-snake",
    "chem-air-oxygen",
    "chem-water-smoke",
    "chem-extinguisher",
    "chem-peroxide-co2",
    "chem-oxygen-support",
    "chem-carbon-sulfuric",
    "chem-ammonia-preparation",
    "chem-alcohol-flame",
    "chem-chlorate-oxygen",
    "chem-candle-observation"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Flame, manifest, container, options);
}

export const Component = Flame;
export { Flame, Viewport3D };
export default Flame;
