// 独立 3D 仪器组件入口：试电笔 (test-pencil)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TestPencil } from "./component.js";

export const manifest = {
  "id": "test-pencil",
  "exportName": "TestPencil",
  "zhName": "试电笔",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "金属笔尖、氖管、限流电阻、弹簧与笔尾金属体组成的试电笔",
  "defaults": {
    "glowing": true
  },
  "propsSchema": [
    {
      "key": "glowing",
      "type": "boolean",
      "default": true,
      "desc": "氖管是否发光"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.7339090909090907,
    1.8389610389610391,
    1.5726623376623374
  ],
  "target": [
    0,
    1.1556,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TestPencil, manifest, container, options);
}

export const Component = TestPencil;
export { TestPencil, Viewport3D };
export default TestPencil;
