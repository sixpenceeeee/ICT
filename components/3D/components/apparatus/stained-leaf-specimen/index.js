// 独立 3D 仪器组件入口：光合作用淀粉碘染叶片样本 (stained-leaf-specimen)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { StainedLeafSpecimen } from "./component.js";

export const manifest = {
  "id": "stained-leaf-specimen",
  "exportName": "StainedLeafSpecimen",
  "zhName": "光合作用淀粉碘染叶片样本",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "zc",
  "author": "extracted",
  "description": "支持未遮光碘液变蓝 vs 遮光区黄褐色对照的三维立体叶片样本",
  "defaults": {
    "color": "#4c8b3d",
    "covered": 0.45,
    "stained": true,
    "positive": true
  },
  "propsSchema": [
    {
      "key": "color",
      "type": "string",
      "default": "#4c8b3d",
      "desc": "叶绿素未脱色底色"
    },
    {
      "key": "covered",
      "type": "number",
      "default": 0.45,
      "desc": "铝箔遮光对照区域比例 0~1"
    },
    {
      "key": "stained",
      "type": "boolean",
      "default": true,
      "desc": "是否滴加碘液显色（见光部分变深蓝）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2,
    2.4,
    4.5
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-leaf-starch"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(StainedLeafSpecimen, manifest, container, options);
}

export const Component = StainedLeafSpecimen;
export { StainedLeafSpecimen, Viewport3D };
export default StainedLeafSpecimen;
