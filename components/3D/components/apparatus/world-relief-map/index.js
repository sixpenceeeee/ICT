// 独立 3D 仪器组件入口：世界立体地形模型 (world-relief-map)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WorldReliefMap } from "./component.js";

export const manifest = {
  "id": "world-relief-map",
  "exportName": "WorldReliefMap",
  "zhName": "世界立体地形模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立式支架承世界浮雕板，七大洲色块起伏+四大洋蓝面+赤道红实线/回归线/极圈+山系起伏+八大岛屿点缀+大洲黄铜针铭牌，highlight 高亮某大洲变红加框",
  "defaults": {
    "highlight": "none",
    "labels": true
  },
  "propsSchema": [
    {
      "key": "highlight",
      "type": "string",
      "default": "none",
      "desc": "高亮大洲（asia/europe/africa/northamerica/southamerica/oceania/antarctica/none）"
    },
    {
      "key": "labels",
      "type": "boolean",
      "default": true,
      "desc": "各大洲铭牌开关，默认 true"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.4113636363636364,
    2.8441558441558445,
    3.0243506493506493
  ],
  "target": [
    0,
    1.53,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WorldReliefMap, manifest, container, options);
}

export const Component = WorldReliefMap;
export { WorldReliefMap, Viewport3D };
export default WorldReliefMap;
