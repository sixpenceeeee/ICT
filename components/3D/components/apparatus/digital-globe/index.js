// 独立 3D 仪器组件入口：多媒体球幕投影演示仪 (digital-globe)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { DigitalGlobe } from "./component.js";

export const manifest = {
  "id": "digital-globe",
  "exportName": "DigitalGlobe",
  "zhName": "多媒体球幕投影演示仪",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立柱托举深色球幕（大陆色块+经纬网格线），底座控制面板带液晶条/旋钮/指示灯，displayMode 切换球面着色",
  "defaults": {
    "displayMode": "terrain"
  },
  "propsSchema": [
    {
      "key": "displayMode",
      "type": "string",
      "default": "terrain",
      "desc": "球面着色模式：terrain 地形 / climate 气候带色环 / night 夜光城市灯点"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.2419999999999998,
    2.592857142857143,
    2.661428571428571
  ],
  "target": [
    0,
    1.4364,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(DigitalGlobe, manifest, container, options);
}

export const Component = DigitalGlobe;
export { DigitalGlobe, Viewport3D };
export default DigitalGlobe;
