// 独立 3D 仪器组件入口：指针式多用电表 (multimeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Multimeter } from "./component.js";

export const manifest = {
  "id": "multimeter",
  "exportName": "Multimeter",
  "zhName": "指针式多用电表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带弧形刻度盘、量程选择旋钮与红黑表笔的指针式多用电表",
  "defaults": {
    "value": 1.5,
    "range": 10,
    "mode": "DCV"
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 1.5,
      "desc": "表盘示数"
    },
    {
      "key": "range",
      "type": "number",
      "default": 10,
      "desc": "所选量程满偏值"
    },
    {
      "key": "mode",
      "type": "string",
      "default": "DCV",
      "desc": "挡位标签（DCV/ACV/DCA/Ω）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8938636363636362,
    2.0762987012987013,
    1.9154220779220776
  ],
  "target": [
    0,
    1.244,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Multimeter, manifest, container, options);
}

export const Component = Multimeter;
export { Multimeter, Viewport3D };
export default Multimeter;
