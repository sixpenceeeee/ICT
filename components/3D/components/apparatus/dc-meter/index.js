// 独立 3D 仪器组件入口：通用直流电流/电压表 (dc-meter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DCMeter } from "./component.js";

export const manifest = {
  "id": "dc-meter",
  "exportName": "DCMeter",
  "zhName": "通用直流电流/电压表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Hu",
  "author": "extracted",
  "description": "通用直流电表原语（Hu），支持切换 A / V 单位与任意满量程",
  "defaults": {
    "value": 0.45,
    "max": 1,
    "unit": "A",
    "title": "直流电表",
    "size": 1.1,
    "terminals": true
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 0.45,
      "desc": "表盘示数"
    },
    {
      "key": "max",
      "type": "number",
      "default": 1,
      "desc": "满量程"
    },
    {
      "key": "unit",
      "type": "string",
      "default": "A",
      "desc": "单位 'A' 或 'V'"
    },
    {
      "key": "title",
      "type": "string",
      "default": "直流电表",
      "desc": "表盘名称"
    },
    {
      "key": "size",
      "type": "number",
      "default": 1.1,
      "desc": "尺寸缩放"
    },
    {
      "key": "terminals",
      "type": "boolean",
      "default": true,
      "desc": "显示接线柱"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "lamp-power",
    "ammeter",
    "pressure"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DCMeter, manifest, container, options);
}

export const Component = DCMeter;
export { DCMeter, Viewport3D };
export default DCMeter;
