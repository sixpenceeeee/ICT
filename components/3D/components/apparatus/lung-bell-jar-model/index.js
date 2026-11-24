// 独立 3D 仪器组件入口：钟罩玻璃肺通气与膈肌运动装置 (lung-bell-jar-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LungBellJarModel } from "./component.js";

export const manifest = {
  "id": "lung-bell-jar-model",
  "exportName": "LungBellJarModel",
  "zhName": "钟罩玻璃肺通气与膈肌运动装置",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": "LabBench",
  "author": "extracted",
  "description": "带钟罩玻璃瓶、Y形玻璃气管、左右肺泡气球及可伸缩膈肌橡皮膜的呼吸通气物理生物模拟器",
  "defaults": {
    "pull": 40
  },
  "propsSchema": [
    {
      "key": "pull",
      "type": "number",
      "default": 40,
      "desc": "膈肌橡皮膜下拉/上推行程 (-100~100)"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.9,
    3.8,
    8.2
  ],
  "target": [
    0,
    2.5,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "bio-breathing"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LungBellJarModel, manifest, container, options);
}

export const Component = LungBellJarModel;
export { LungBellJarModel, Viewport3D };
export default LungBellJarModel;
