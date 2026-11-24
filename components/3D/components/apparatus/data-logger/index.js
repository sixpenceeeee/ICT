// 独立 3D 仪器组件入口：数据采集器 (data-logger)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DataLogger } from "./component.js";

export const manifest = {
  "id": "data-logger",
  "exportName": "DataLogger",
  "zhName": "数据采集器",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "楔形斜面屏主机，点阵屏按通道数显示多条实时波形，顶部4通道BNC端口接入带色环的传感器探头线",
  "defaults": {
    "channels": 2,
    "display": 0.6
  },
  "propsSchema": [
    {
      "key": "channels",
      "type": "number",
      "default": 2,
      "desc": "接入传感器通道数 1~4（默认2），决定端口连线与屏上波形条数"
    },
    {
      "key": "display",
      "type": "number",
      "default": 0.6,
      "desc": "屏幕波形幅度 0~1，驱动点阵波形形状"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.3900000000000001,
    1.215
  ],
  "target": [
    0,
    0.854,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DataLogger, manifest, container, options);
}

export const Component = DataLogger;
export { DataLogger, Viewport3D };
export default DataLogger;
