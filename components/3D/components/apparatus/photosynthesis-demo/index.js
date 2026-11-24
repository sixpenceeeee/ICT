// 独立 3D 仪器组件入口：光合作用演示器 (photosynthesis-demo)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PhotosynthesisDemo } from "./component.js";

export const manifest = {
  "id": "photosynthesis-demo",
  "exportName": "PhotosynthesisDemo",
  "zhName": "光合作用演示器",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "玻璃钟罩内水槽养金鱼藻，倒扣漏斗收集氧气泡入倒置集气管，台灯从上方照射，lightOn 开灯、oxygenRate 驱动气泡串与集气段",
  "defaults": {
    "lightOn": true,
    "oxygenRate": 0.6
  },
  "propsSchema": [
    {
      "key": "lightOn",
      "type": "boolean",
      "default": true,
      "desc": "台灯是否点亮，驱动灯泡/光斑/杆上指示"
    },
    {
      "key": "oxygenRate",
      "type": "number",
      "default": 0.6,
      "desc": "光合放氧速率 0~1，驱动气泡串数量与集气管气段高度"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.53,
    1.215
  ],
  "target": [
    0,
    0.9996,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PhotosynthesisDemo, manifest, container, options);
}

export const Component = PhotosynthesisDemo;
export { PhotosynthesisDemo, Viewport3D };
export default PhotosynthesisDemo;
