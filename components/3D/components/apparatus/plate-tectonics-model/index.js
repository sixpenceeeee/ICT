// 独立 3D 仪器组件入口：板块俯冲碰撞与地震火山带模型 (plate-tectonics-model)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { PlateTectonicsModel } from "./component.js";

export const manifest = {
  "id": "plate-tectonics-model",
  "exportName": "PlateTectonicsModel",
  "zhName": "板块俯冲碰撞与地震火山带模型",
  "category": "geography",
  "categoryZh": "地理天体与地形模型",
  "discipline": "geography",
  "sourceSymbol": "LabBench",
  "author": "extracted",
  "description": "呈现岩石圈洋陆板块俯冲消亡带、海沟弧后火山岩浆柱与裂谷生长边界的立体地质模型",
  "defaults": {
    "mode": 0,
    "amount": 60
  },
  "propsSchema": [
    {
      "key": "mode",
      "type": "number",
      "default": 0,
      "desc": "边界类型 0=汇聚俯冲 1=张裂生长 2=转换断层"
    },
    {
      "key": "amount",
      "type": "number",
      "default": 60,
      "desc": "板块错动行程 0~100"
    }
  ],
  "showBench": false,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    -0.3,
    4.6,
    12.2
  ],
  "target": [
    0,
    1.2,
    0
  ],
  "usedInCount": 1,
  "usedInExperiments": [
    "geo-plates"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(PlateTectonicsModel, manifest, container, options);
}

export const Component = PlateTectonicsModel;
export { PlateTectonicsModel, Viewport3D };
export default PlateTectonicsModel;
