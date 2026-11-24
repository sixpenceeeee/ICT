// 独立 3D 仪器组件入口：泥三角 (clay-triangle)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ClayTriangle } from "./component.js";

export const manifest = {
  "id": "clay-triangle",
  "exportName": "ClayTriangle",
  "zhName": "泥三角",
  "category": "chemistry",
  "categoryZh": "化学器皿与加热",
  "discipline": "chemistry",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "铁丝与陶瓷管组成的泥三角",
  "defaults": {},
  "propsSchema": [],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.33,
    1.215
  ],
  "target": [
    0,
    0.7916,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ClayTriangle, manifest, container, options);
}

export const Component = ClayTriangle;
export { ClayTriangle, Viewport3D };
export default ClayTriangle;
