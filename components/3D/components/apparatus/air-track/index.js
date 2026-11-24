// 独立 3D 仪器组件入口：气垫导轨 (air-track)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { AirTrack } from "./component.js";

export const manifest = {
  "id": "air-track",
  "exportName": "AirTrack",
  "zhName": "气垫导轨",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "带气孔的铝型材导轨、滑块与调平支脚",
  "defaults": {
    "tilt": 0,
    "gliderAt": 0.55
  },
  "propsSchema": [
    {
      "key": "tilt",
      "type": "number",
      "default": 0,
      "desc": "导轨倾角 (rad)"
    },
    {
      "key": "gliderAt",
      "type": "number",
      "default": 0.55,
      "desc": "滑块位置 (-0.9~0.9)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.5954545454545455,
    2.5444805194805196,
    3.418831168831169
  ],
  "target": [
    0,
    1.036,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(AirTrack, manifest, container, options);
}

export const Component = AirTrack;
export { AirTrack, Viewport3D };
export default AirTrack;
