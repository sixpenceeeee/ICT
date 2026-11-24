/**
 * WeduLab 实验组件挂载器
 *
 * WeduLab 实验源码是命令式 Three.js + Canvas2D + React(UI层)，与主入口 bundle
 * (index-Ch3WoReZ.js) 的内部 React/ReactDOM 运行时深度耦合；该 bundle 未导出
 * createRoot，无法在脱离站点的环境里用独立 ReactDOM 挂载。
 * 可靠的挂载方式：iframe 到站点对应实验路由（本地镜像已完整可运行）。
 */
const SITE_ORIGIN = (typeof window !== 'undefined' && window.__WEDULAB_ORIGIN__) ||
  'http://127.0.0.1:8900';

export function mountLab(Experiment, manifest, container, options = {}) {
  const el = typeof container === 'string' ? document.querySelector(container) : container;
  if (!el) throw new Error('mountLab: container not found');
  const height = options.height || 720;
  const iframe = document.createElement('iframe');
  iframe.src = SITE_ORIGIN + manifest.route + '?lang=zh-CN';
  iframe.title = manifest.title;
  iframe.setAttribute('loading', 'lazy');
  iframe.setAttribute('allow', 'fullscreen; clipboard-read; clipboard-write');
  iframe.style.cssText = `width:100%;height:${typeof height === 'number' ? height + 'px' : height};border:0;border-radius:12px;background:#0f1216;`;
  el.appendChild(iframe);
  return {
    manifest, iframe,
    unmount() { iframe.remove(); },
    getExperiment() { return Experiment; },
  };
}

export function listExperiments(catalog, filter = {}) {
  let items = catalog.experiments || catalog;
  if (filter.subject) items = items.filter((x) => x.subject === filter.subject);
  if (filter.q) {
    const q = String(filter.q).toLowerCase();
    items = items.filter((x) =>
      (x.title || '').toLowerCase().includes(q) ||
      (x.id || '').toLowerCase().includes(q) ||
      (x.knowledge || '').toLowerCase().includes(q));
  }
  return items;
}

export default mountLab;
