// 独立 3D 仪器组件入口：投影仪模型 (projector-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ProjectorModel } from "./component.js";

export const manifest = {
  "id": "projector-model",
  "exportName": "ProjectorModel",
  "zhName": "投影仪模型",
  "category": "optics",
  "categoryZh": "光学仪器",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "光源、聚光镜、幻灯片夹与投影镜头",
  "defaults": {
    "distance": 0.7,
    "on": true
  },
  "propsSchema": [
    {
      "key": "distance",
      "type": "number",
      "default": 0.7,
      "desc": "投影距离 (m)"
    },
    {
      "key": "on",
      "type": "boolean",
      "default": true,
      "desc": "是否开灯"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8999999999999999,
    1.8171428571428572,
    1.9285714285714286
  ],
  "target": [
    0,
    0.9684,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(ProjectorModel, manifest, container, options);
}

export const Component = ProjectorModel;
export { ProjectorModel, Viewport3D };
export default ProjectorModel;
