// 独立 3D 仪器组件入口：受迫振动和共振摆 (resonance-pendulum)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { ResonancePendulum } from "./component.js";

export const manifest = {
  "id": "resonance-pendulum",
  "exportName": "ResonancePendulum",
  "zhName": "受迫振动和共振摆",
  "category": "mechanics",
  "categoryZh": "力学与测量",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "黄铜横梁挂摆长渐变的四只单摆，中央驱动摆经钢簧片带动横梁，与驱动摆等长的摆以最大摆幅共振，带摆动参考弧线",
  "defaults": {
    "bobs": 4,
    "driveAmplitude": 0.35
  },
  "propsSchema": [
    {
      "key": "bobs",
      "type": "number",
      "default": 4,
      "desc": "单摆数量 3~4（默认4，摆长自0.52m渐减）"
    },
    {
      "key": "driveAmplitude",
      "type": "number",
      "default": 0.35,
      "desc": "驱动摆初始偏角弧度 0~0.8，等长摆按0.72倍随动"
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
  return mountApparatus(ResonancePendulum, manifest, container, options);
}

export const Component = ResonancePendulum;
export { ResonancePendulum, Viewport3D };
export default ResonancePendulum;
