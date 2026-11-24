// 独立 3D 仪器组件入口：立柱台座直流表 (pedestal-meter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PedestalMeter } from "./component.js";

export const manifest = {
  "id": "pedestal-meter",
  "exportName": "PedestalMeter",
  "zhName": "立柱台座直流表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Of",
  "author": "extracted",
  "description": "自带底座、立柱支架与底座接线柱的台式直流电表（源自电功率实验）",
  "defaults": {
    "value": 2.5,
    "max": 3,
    "unit": "V",
    "title": "直流电压表"
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 2.5,
      "desc": "测量读数"
    },
    {
      "key": "max",
      "type": "number",
      "default": 3,
      "desc": "量程上限"
    },
    {
      "key": "unit",
      "type": "string",
      "default": "V",
      "desc": "单位 'A' / 'V'"
    },
    {
      "key": "title",
      "type": "string",
      "default": "直流电压表",
      "desc": "标签标题"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.5,
    4.2
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PedestalMeter, manifest, container, options);
}

export const Component = PedestalMeter;
export { PedestalMeter, Viewport3D };
export default PedestalMeter;
