/**
 * WeduLab 组件库统一入口
 * 导出 loadCatalog / loadExperiment / listExperiments / mountLab。
 *
 * catalog.json 用 fetch 加载（浏览器不允许以 ES module 方式 import JSON，
 * 服务器对 .json 返回 application/json MIME）。
 */
import { listExperiments, mountLab } from "./_shared/mount.js";

export { listExperiments, mountLab };

let _catalog = null;
export async function loadCatalog() {
  if (!_catalog) _catalog = await fetch("./catalog.json").then((r) => r.json());
  return _catalog;
}

export async function loadExperiment(id) {
  const catalog = await loadCatalog();
  const e = catalog.experiments.find((x) => x.id === id);
  if (!e) throw new Error("unknown experiment: " + id);
  const m = await import(`./experiments/${e.subject}/${e.id}/component.js`);
  return m.default;
}

export async function mountById(id, container, options = {}) {
  const catalog = await loadCatalog();
  const e = catalog.experiments.find((x) => x.id === id);
  if (!e) throw new Error("unknown experiment: " + id);
  const Experiment = await loadExperiment(id);
  return mountLab(Experiment, e, container, options);
}

export default { loadCatalog, loadExperiment, listExperiments, mountLab, mountById };
