// 独立 3D 仪器组件入口：直流电压表 (voltmeter)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { Voltmeter } from "./component.js";

export const manifest = {
  "id": "voltmeter",
  "exportName": "Voltmeter",
  "zhName": "直流电压表",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Hu",
  "author": "extracted",
  "description": "独立封装的直流电压表组件（含 0~3V / 0~15V 动态刻度表盘、偏转指针与红黑接线柱）",
  "defaults": {
    "value": 1.8,
    "max": 3,
    "title": "直流电压表",
    "size": 1.1,
    "terminals": true
  },
  "propsSchema": [
    {
      "key": "value",
      "type": "number",
      "default": 1.8,
      "desc": "表盘读数 (V)"
    },
    {
      "key": "max",
      "type": "number",
      "default": 3,
      "desc": "量程上限，常见 3 或 15 (V)"
    },
    {
      "key": "title",
      "type": "string",
      "default": "直流电压表",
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
  "usedInCount": 1,
  "usedInExperiments": [
    "lamp-power"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(Voltmeter, manifest, container, options);
}

export const Component = Voltmeter;
export { Voltmeter, Viewport3D };
export default Voltmeter;
