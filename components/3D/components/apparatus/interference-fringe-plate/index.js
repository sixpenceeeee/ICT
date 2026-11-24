// 独立 3D 仪器组件入口：双缝干涉明暗条纹光屏 (interference-fringe-plate)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { InterferenceFringePlate } from "./component.js";

export const manifest = {
  "id": "interference-fringe-plate",
  "exportName": "InterferenceFringePlate",
  "zhName": "双缝干涉明暗条纹光屏",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": "Ob",
  "author": "extracted",
  "description": "基于双缝波动方程实算生成亮暗相间单色干涉图样的毛玻璃屏（含支架）",
  "defaults": {
    "spacing": 0.25,
    "color": 1
  },
  "propsSchema": [
    {
      "key": "spacing",
      "type": "number",
      "default": 0.25,
      "desc": "明暗条纹间距密度"
    },
    {
      "key": "color",
      "type": "number",
      "default": 1,
      "desc": "颜色索引 0红 / 1绿 / 2紫蓝"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.1,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(InterferenceFringePlate, manifest, container, options);
}

export const Component = InterferenceFringePlate;
export { InterferenceFringePlate, Viewport3D };
export default InterferenceFringePlate;
