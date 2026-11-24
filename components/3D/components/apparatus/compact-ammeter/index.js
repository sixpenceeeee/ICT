// 独立 3D 仪器组件入口：高中紧凑型电流表 (compact-ammeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CompactAmmeter } from "./component.js";

export const manifest = {
  "id": "compact-ammeter",
  "exportName": "CompactAmmeter",
  "zhName": "高中紧凑型电流表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "mc",
  "author": "extracted",
  "description": "高中电学实验专用的斜面数显紧凑电流表模块",
  "defaults": {
    "name": "AMMETER · A",
    "value": "0.42 A",
    "polarity": true
  },
  "propsSchema": [
    {
      "key": "name",
      "type": "string",
      "default": "AMMETER · A",
      "desc": "表头标题"
    },
    {
      "key": "value",
      "type": "string",
      "default": "0.42 A",
      "desc": "数显文本"
    },
    {
      "key": "polarity",
      "type": "boolean",
      "default": true,
      "desc": "是否显示极性符号"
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
    1.05,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "high-phys-resistivity",
    "high-phys-emf"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(CompactAmmeter, manifest, container, options);
}

export const Component = CompactAmmeter;
export { CompactAmmeter, Viewport3D };
export default CompactAmmeter;
