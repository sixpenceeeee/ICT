// 独立 3D 仪器组件入口：人体半身解剖模型 (bio-torso-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BioTorsoModel } from "./component.js";

export const manifest = {
  "id": "bio-torso-model",
  "exportName": "BioTorsoModel",
  "zhName": "人体半身解剖模型",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "半身躯干剖开：胸腔双肺+心脏+膈+肝胃肠器官块，organs 驱动器官整体微抬离（可拆演示），底座立杆",
  "defaults": {
    "organs": true
  },
  "propsSchema": [
    {
      "key": "organs",
      "type": "boolean",
      "default": true,
      "desc": "器官是否整体微抬离（可拆演示）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5670000000000001,
    1.485,
    1.215
  ],
  "target": [
    0,
    0.9528,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BioTorsoModel, manifest, container, options);
}

export const Component = BioTorsoModel;
export { BioTorsoModel, Viewport3D };
export default BioTorsoModel;
