// 独立 3D 仪器组件入口：面板红黑接线柱 (binding-post)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BindingPost } from "./component.js";

export const manifest = {
  "id": "binding-post",
  "exportName": "BindingPost",
  "zhName": "面板红黑接线柱",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "wo",
  "author": "extracted",
  "description": "紧凑金属红/黑面板接线柱",
  "defaults": {
    "positive": true,
    "front": false
  },
  "propsSchema": [
    {
      "key": "positive",
      "type": "boolean",
      "default": true,
      "desc": "true 红正 / false 黑负"
    },
    {
      "key": "front",
      "type": "boolean",
      "default": false,
      "desc": "是否朝前水平安装"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    1.6,
    2,
    3.6
  ],
  "target": [
    0,
    0.9,
    0
  ],
  "usedInCount": 3,
  "usedInExperiments": [
    "high-phys-resistivity",
    "high-phys-emf",
    "high-phys-induction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BindingPost, manifest, container, options);
}

export const Component = BindingPost;
export { BindingPost, Viewport3D };
export default BindingPost;
