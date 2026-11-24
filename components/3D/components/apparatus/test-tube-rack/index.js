// 独立 3D 仪器组件入口：试管架 (test-tube-rack)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { TestTubeRack } from "./component.js";

export const manifest = {
  "id": "test-tube-rack",
  "exportName": "TestTubeRack",
  "zhName": "试管架",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "木质试管架与成排试管",
  "defaults": {
    "tubes": 4
  },
  "propsSchema": [
    {
      "key": "tubes",
      "type": "number",
      "default": 4,
      "desc": "试管数量 (1~6)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.46,
    1.215
  ],
  "target": [
    0,
    0.9268000000000001,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(TestTubeRack, manifest, container, options);
}

export const Component = TestTubeRack;
export { TestTubeRack, Viewport3D };
export default TestTubeRack;
