// 独立 3D 仪器组件入口：空盒气压计 (barometer)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Barometer } from "./component.js";

export const manifest = {
  "id": "barometer",
  "exportName": "Barometer",
  "zhName": "空盒气压计",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "座式黄铜圆壳空盒气压计，白底黑字270°刻度盘配红指针，顶部带悬挂环，木质底座黄铜立柱承托",
  "defaults": {
    "pressure": 101.3
  },
  "propsSchema": [
    {
      "key": "pressure",
      "type": "number",
      "default": 101.3,
      "desc": "气压读数 kPa（默认101.3，量程95~105线性映射指针-132°~+132°）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.54,
    1.215
  ],
  "target": [
    0,
    1.01,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Barometer, manifest, container, options);
}

export const Component = Barometer;
export { Barometer, Viewport3D };
export default Barometer;
