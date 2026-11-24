// 独立 3D 仪器组件入口：电磁螺线管线圈 (solenoid-coil)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { SolenoidCoil } from "./component.js";

export const manifest = {
  "id": "solenoid-coil",
  "exportName": "SolenoidCoil",
  "zhName": "电磁螺线管线圈",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": "Ab",
  "author": "extracted",
  "description": "带绝缘骨架、多匝铜线绕组、底座支架与双接线柱的可调匝数螺线管线圈（已归心）",
  "defaults": {
    "turns": 360
  },
  "propsSchema": [
    {
      "key": "turns",
      "type": "number",
      "default": 360,
      "desc": "绕组匝数（90~450）"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    2.3,
    2.4,
    4.2
  ],
  "target": [
    0,
    1.35,
    0
  ],
  "usedInCount": 2,
  "usedInExperiments": [
    "solenoid",
    "high-phys-induction"
  ],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(SolenoidCoil, manifest, container, options);
}

export const Component = SolenoidCoil;
export { SolenoidCoil, Viewport3D };
export default SolenoidCoil;
