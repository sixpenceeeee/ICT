// 独立 3D 仪器组件入口：直流电流表 (ammeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Ammeter } from "./component.js";

export const manifest = {
  "id": "ammeter",
  "exportName": "Ammeter",
  "zhName": "直流电流表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Hu",
  "author": "extracted",
  "description": "独立封装的直流电流表组件（含 0~0.6A / 0~3A 动态刻度表盘、偏转指针与红黑接线柱）",
  "defaults": {
    "value": 0.36,
    "max": 0.6,
    "title": "直流电流表",
    "size": 1.1,
    "terminals": true
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 0.36,
      "desc": "表盘电流读数 (A)"
    },
    {
      "key": "max",
      "type": "number",
      "default": 0.6,
      "desc": "量程上限，常见 0.6 或 3 (A)"
    },
    {
      "key": "title",
      "type": "string",
      "default": "直流电流表",
      "desc": "表盘标题"
    },
    {
      "key": "size",
      "type": "number",
      "default": 1.1,
      "desc": "表头宽度尺寸"
    },
    {
      "key": "terminals",
      "type": "boolean",
      "default": true,
      "desc": "是否显示红黑接线柱"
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
    1.9,
    2.2,
    3.9
  ],
  "target": [
    0,
    1.15,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "lamp-power",
    "ammeter"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Ammeter, manifest, container, options);
}

export const Component = Ammeter;
export { Ammeter, Viewport3D };
export default Ammeter;
