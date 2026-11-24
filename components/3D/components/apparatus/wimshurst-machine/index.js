// 独立 3D 仪器组件入口：感应起电机 (wimshurst-machine)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { WimshurstMachine } from "./component.js";

export const manifest = {
  "id": "wimshurst-machine",
  "exportName": "WimshurstMachine",
  "zhName": "感应起电机",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "双盘相对旋转感应起电机，玻璃介质盘带12片铝箔扇形贴片，配集电梳、两只莱顿瓶、放电叉球隙与摇柄，静电系列演示用",
  "defaults": {
    "speed": 0.35,
    "spark": true
  },
  "propsSchema": [
    {
      "key": "speed",
      "type": "number",
      "default": 0.35,
      "desc": "摇柄转速 0~1，驱动两盘相对反转与摇柄转角，≥0.55 时球隙出火花"
    },
    {
      "key": "spark",
      "type": "boolean",
      "default": true,
      "desc": "是否允许显示放电火花"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.6774545454545453,
    1.755194805194805,
    1.4516883116883115
  ],
  "target": [
    0,
    1.1244,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(WimshurstMachine, manifest, container, options);
}

export const Component = WimshurstMachine;
export { WimshurstMachine, Viewport3D };
export default WimshurstMachine;
