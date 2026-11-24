// 独立 3D 仪器组件入口：3D 轴向可拖拽交互手柄 (draggable-handle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DraggableHandle } from "./component.js";

export const manifest = {
  "id": "draggable-handle",
  "exportName": "DraggableHandle",
  "zhName": "3D 轴向可拖拽交互手柄",
  "category": "common",
  "categoryZh": "实验台、标注与通用原语",
  "discipline": "common",
  "sourceSymbol": "$r",
  "author": "extracted",
  "description": "支持按 X/Y 轴在三维视口内指针捕获拖动的绿色脉冲光环手柄",
  "defaults": {
    "label": "左右拖动手柄",
    "value": 0,
    "min": -10,
    "max": 10,
    "step": 1,
    "axis": "x"
  },
  "propsSchema": [
    {
      "key": "label",
      "type": "string",
      "default": "左右拖动手柄",
      "desc": "悬浮提示"
    },
    {
      "key": "value",
      "type": "number",
      "default": 0,
      "desc": "当前受控值"
    },
    {
      "key": "min",
      "type": "number",
      "default": -10,
      "desc": "下限"
    },
    {
      "key": "max",
      "type": "number",
      "default": 10,
      "desc": "上限"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.9,
    2.2,
    3.8
  ],
  "target": [
    0,
    1.05,
    0
  ],
  "usedInCount": 10,
  "usedInExperiments": [
    "high-phys-ticker",
    "high-phys-hooke",
    "high-phys-newton",
    "high-phys-energy",
    "high-phys-projectile",
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction",
    "high-phys-momentum",
    "high-phys-interference"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DraggableHandle, manifest, container, options);
}

export const Component = DraggableHandle;
export { DraggableHandle, Viewport3D };
export default DraggableHandle;
