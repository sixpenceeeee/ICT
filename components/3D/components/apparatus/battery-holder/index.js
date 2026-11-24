// 独立 3D 仪器组件入口：电池盒 (battery-holder)
import { mountApparatus, Viewport3D } from "../../_shared/runtime.js";
import { BatteryHolder } from "./component.js";

export const manifest = {
  "id": "battery-holder",
  "exportName": "BatteryHolder",
  "zhName": "电池盒",
  "category": "electricity",
  "categoryZh": "电学与磁学",
  "discipline": "physics",
  "sourceSymbol": null,
  "author": "handwritten",
  "description": "可装 1~4 节干电池的串联电池盒，带弹簧负极与接线柱",
  "defaults": {
    "cells": 2
  },
  "propsSchema": [
    {
      "key": "cells",
      "type": "number",
      "default": 2,
      "desc": "装入的干电池节数 (1~4)"
    }
  ],
  "showBench": true,
  "needsTime": false,
  "interactiveToggle": null,
  "camera": [
    0.5727272727272726,
    1.4704545454545455,
    1.2272727272727273
  ],
  "target": [
    0,
    0.9319999999999999,
    0
  ],
  "usedInCount": 0,
  "usedInExperiments": [],
  "entry": "./index.js",
  "componentModule": "./component.js"
};

export function mount(container, options = {}) {
  return mountApparatus(BatteryHolder, manifest, container, options);
}

export const Component = BatteryHolder;
export { BatteryHolder, Viewport3D };
export default BatteryHolder;
