// 独立 3D 仪器组件入口：样方框 (quadrat-frame)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { QuadratFrame } from "./component.js";

export const manifest = {
  "id": "quadrat-frame",
  "exportName": "QuadratFrame",
  "zhName": "样方框",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "四段铝管方框+四角铸铝直角接头（紧定螺栓+红色六角帽），边中点白胶带标记，大于0.5m自动加分区细绳，平放调查用",
  "defaults": {
    "size": 1
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "number",
      "default": 1,
      "desc": "样方边长（米，0.3~1.2，默认1m，联动管长/接头位/分区绳）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8181818181818181,
    1.5592207792207793,
    1.7532467532467533
  ],
  "target": [
    0,
    0.7812,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(QuadratFrame, manifest, container, options);
}

export const Component = QuadratFrame;
export { QuadratFrame, Viewport3D };
export default QuadratFrame;
