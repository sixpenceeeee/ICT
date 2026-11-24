// 独立 3D 仪器组件入口：导轨游标标尺 (metric-rail-scale)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { MetricRailScale } from "./component.js";

export const manifest = {
  "id": "metric-rail-scale",
  "exportName": "MetricRailScale",
  "zhName": "导轨游标标尺",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": "t1",
  "author": "extracted",
  "description": "带红色位置指示针的水平导轨标尺组件",
  "defaults": {
    "zero": -1.4,
    "length": 2.8,
    "max": 100,
    "y": 0.04,
    "z": 0,
    "pointer": 0.2
  },
  "propsSchema": [
    {
      "key": "zero",
      "type": "number",
      "default": -1.4,
      "desc": "零刻度 X 坐标"
    },
    {
      "key": "length",
      "type": "number",
      "default": 2.8,
      "desc": "标尺长度"
    },
    {
      "key": "max",
      "type": "number",
      "default": 100,
      "desc": "满刻度值 (cm)"
    },
    {
      "key": "pointer",
      "type": "number",
      "default": 0.2,
      "desc": "当前红色指针位置"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.2,
    2.2,
    4
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 4,
  "usedInExperiments": [
    "friction-measure",
    "friction-board",
    "friction-stack",
    "rolling-friction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(MetricRailScale, manifest, container, options);
}

export const Component = MetricRailScale;
export { MetricRailScale, Viewport3D };
export default MetricRailScale;
