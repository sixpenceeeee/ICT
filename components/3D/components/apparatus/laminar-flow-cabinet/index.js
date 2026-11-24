// 独立 3D 仪器组件入口：超净工作台 (laminar-flow-cabinet)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { LaminarFlowCabinet } from "./component.js";

export const manifest = {
  "id": "laminar-flow-cabinet",
  "exportName": "LaminarFlowCabinet",
  "zhName": "超净工作台",
  "category": "biology",
  "categoryZh": "生物解剖与显微模型",
  "discipline": "biology",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "立式箱体：前斜玻璃窗+侧玻璃+内部多孔台面+顶部滤芯格栅与散流网，风机指示与层流气幕随 fanOn",
  "defaults": {
    "fanOn": true
  },
  "propsSchema": [
    {
      "key": "fanOn",
      "type": "boolean",
      "default": true,
      "desc": "风机与照明是否开启，点亮灯带/指示灯并显示下行气幕"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.8844545454545454,
    2.0623376623376624,
    1.8952597402597402
  ],
  "target": [
    0,
    1.2388,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(LaminarFlowCabinet, manifest, container, options);
}

export const Component = LaminarFlowCabinet;
export { LaminarFlowCabinet, Viewport3D };
export default LaminarFlowCabinet;
