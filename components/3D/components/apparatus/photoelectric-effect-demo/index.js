// 独立 3D 仪器组件入口：光电效应实验装置 (photoelectric-effect-demo)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PhotoelectricEffectDemo } from "./component.js";

export const manifest = {
  "id": "photoelectric-effect-demo",
  "exportName": "PhotoelectricEffectDemo",
  "zhName": "光电效应实验装置",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "底座上紫外灯管横照可调升降锌板，铜联线接验电器，金箔张角指示锌板带电状态，紫外灯可见紫光光束",
  "defaults": {
    "uvOn": true,
    "zincCharged": true
  },
  "propsSchema": [
    {
      "key": "uvOn",
      "type": "boolean",
      "default": true,
      "desc": "紫外灯是否开启，控制灯管发光与紫光光束"
    },
    {
      "key": "zincCharged",
      "type": "boolean",
      "default": true,
      "desc": "锌板是否带电，驱动验电器金箔张角（带电0.42rad/放电0.06rad）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6872727272727271,
    1.6895454545454545,
    1.4727272727272727
  ],
  "target": [
    0,
    1.0464,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PhotoelectricEffectDemo, manifest, container, options);
}

export const Component = PhotoelectricEffectDemo;
export { PhotoelectricEffectDemo, Viewport3D };
export default PhotoelectricEffectDemo;
