// 独立 3D 仪器组件入口：中国立体地形模型 (china-relief-map)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ChinaReliefMap } from "./component.js";

export const manifest = {
  "id": "china-relief-map",
  "exportName": "ChinaReliefMap",
  "zhName": "中国立体地形模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立式支架承中国轮廓浮雕板，三级阶梯台地色块（青藏棕/中部黄/东部绿）+四大高原盆地平原凹凸起伏+海南台湾点+南海诸岛小图（九段虚线+岛点）+经纬细线",
  "defaults": {
    "region": "none"
  },
  "propsSchema": [
    {
      "key": "region",
      "type": "string",
      "default": "none",
      "desc": "高亮地形区（qingzang/tarim/junggar/neimenggu/huangtu/yungui/sichuan/dongbei/huabei/changjiang/dongnan/none，高亮块变红抬升加框）"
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
  return mountApparatus(ChinaReliefMap, manifest, container, options);
}

export const Component = ChinaReliefMap;
export { ChinaReliefMap, Viewport3D };
export default ChinaReliefMap;
