// 独立 3D 仪器组件入口：试管刷 (test-tube-brush)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TestTubeBrush } from "./component.js";

export const manifest = {
  "id": "test-tube-brush",
  "exportName": "TestTubeBrush",
  "zhName": "试管刷",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铁丝骨架、螺旋刷毛与手柄",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.38,
    1.215
  ],
  "target": [
    0,
    0.8436,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TestTubeBrush, manifest, container, options);
}

export const Component = TestTubeBrush;
export { TestTubeBrush, Viewport3D };
export default TestTubeBrush;
