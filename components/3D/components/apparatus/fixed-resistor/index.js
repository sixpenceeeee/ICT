// 独立 3D 仪器组件入口：定值绕线电阻 (fixed-resistor)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { FixedResistor } from "./component.js";

export const manifest = {
  "id": "fixed-resistor",
  "exportName": "FixedResistor",
  "zhName": "定值绕线电阻",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "R",
  "author": "extracted",
  "description": "由底座、瓷管骨架、铜丝线圈、双接线柱与欧姆铭牌构成的独立定值电阻器（源自 ammeter 场景）",
  "defaults": {
    "ohms": 10
  },
  "propsSchema": [
    {
      "key": "ohms",
      "type": "number",
      "default": 10,
      "desc": "标称阻值 (Ω)"
    },
    {
      "key": "at",
      "type": "vec3",
      "default": [
        0,
        0,
        0
      ],
      "desc": "世界坐标位置"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.2,
    3.9
  ],
  "target": [
    0,
    1,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "ammeter"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(FixedResistor, manifest, container, options);
}

export const Component = FixedResistor;
export { FixedResistor, Viewport3D };
export default FixedResistor;
