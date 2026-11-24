// 独立 3D 仪器组件入口：试管 (test-tube)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TestTube } from "./component.js";

export const manifest = {
  "id": "test-tube",
  "exportName": "TestTube",
  "zhName": "试管",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "圆底卷口试管，可设置液面与液体颜色",
  "defaults": {
    "size": 1,
    "fill": 0.4,
    "color": "#8fd0e8"
  },
  "propsSchema": [
    {
      "key": "size",
      "type": "number",
      "default": 1,
      "desc": "试管尺寸倍率"
    },
    {
      "key": "fill",
      "type": "number",
      "default": 0.4,
      "desc": "液面高度比例"
    },
    {
      "key": "color",
      "type": "string",
      "default": "#8fd0e8",
      "desc": "液体颜色"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.48,
    1.215
  ],
  "target": [
    0,
    0.9476,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TestTube, manifest, container, options);
}

export const Component = TestTube;
export { TestTube, Viewport3D };
export default TestTube;
