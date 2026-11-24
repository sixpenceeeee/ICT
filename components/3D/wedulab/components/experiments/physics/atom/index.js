/**
 * WeduLab 实验组件入口：原子的结构与光谱 · AtomLab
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
