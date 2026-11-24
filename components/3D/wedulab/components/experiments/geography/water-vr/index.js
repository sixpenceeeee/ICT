/**
 * WeduLab 实验组件入口：水循环 VR 沙盘 · WaterCycleVR
 * 用法：import { mount, Experiment } from "./index.js";
 */
import { mountLab } from "../../../_shared/mount.js";
import Experiment from "./component.js";
import meta from "./manifest.json";

export const manifest = meta;
export { Experiment };

export function mount(container, options = {}) {
  return mountLab(Experiment, meta, container, options);
}

export default Experiment;
