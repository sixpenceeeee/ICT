// 独立 3D 仪器组件入口：高中紧凑型电压表 (compact-voltmeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { CompactVoltmeter } from "./component.js";

export const manifest = {
  "id": "compact-voltmeter",
  "exportName": "CompactVoltmeter",
  "zhName": "高中紧凑型电压表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "mc",
  "author": "extracted",
  "description": "高中电学实验专用的斜面数显紧凑电压表模块",
  "defaults": {
    "name": "VOLTMETER · V",
    "value": "2.45 V",
    "polarity": true
  },
  "propsSchema": [
    {
      "key": "name",
      "type": "string",
      "default": "VOLTMETER · V",
      "desc": "表头标题"
    },
    {
      "key": "value",
      "type": "string",
      "default": "2.45 V",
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
  return mountApparatus(CompactVoltmeter, manifest, container, options);
}

export const Component = CompactVoltmeter;
export { CompactVoltmeter, Viewport3D };
export default CompactVoltmeter;
