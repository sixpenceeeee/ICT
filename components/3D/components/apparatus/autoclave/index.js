// 独立 3D 仪器组件入口：高压蒸汽灭菌锅 (autoclave)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Autoclave } from "./component.js";

export const manifest = {
  "id": "autoclave",
  "exportName": "Autoclave",
  "zhName": "高压蒸汽灭菌锅",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立式圆罐高压灭菌锅，门盖螺栓+压力表+安全阀+控制面板，湿热灭菌用",
  "defaults": {
    "pressure": 0.6
  },
  "propsSchema": [
    {
      "key": "pressure",
      "type": "number",
      "default": 0.6,
      "desc": "锅内压力 0~1，驱动表针与指示灯"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6398181818181818,
    1.6993506493506496,
    1.3710389610389613
  ],
  "target": [
    0,
    1.1036000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Autoclave, manifest, container, options);
}

export const Component = Autoclave;
export { Autoclave, Viewport3D };
export default Autoclave;
