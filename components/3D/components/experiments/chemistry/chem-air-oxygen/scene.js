// 3D 交互场景组件：测定空气中氧气的含量 (chem-air-oxygen)
import { Ao, Ar, Nc, Nt, Oa, Pe, Qo, So, dt, k, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { wh } from "./model.js";

function bm(e, s) {
  const r = 2.46 * e / 500,
    o = 500 / (Math.PI * .74 ** 2 * 2.46) * (Math.PI * .61 ** 2 * 1.42);
  return {
    innerHeight: r,
    jarFraction: s / e,
    reservoirFraction: .75 - s / o,
    reservoirCapacity: o,
    reservoirLevel: .04 + 1.42 * (.75 - s / o)
  };
}
function G7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => wh(e, s.current),
    i = bm(e.volume, 0).innerHeight,
    l = i + .04,
    c = .78;
  return t.jsxs(Ao, {
    width: 7.2,
    children: [t.jsx(Pe, {
      at: [-.8, l / 2 + .08, 0],
      radius: c,
      height: l,
      onClick: a
    }), t.jsx(dt, {
      at: [-.8, l + .08, 0],
      radius: c
    }), t.jsx("group", {
      position: [-.8, .12, 0],
      children: t.jsx(tt, {
        radius: c - .04,
        height: i,
        fill: () => n().water / e.volume
      })
    }), t.jsx(Oa, {
      at: [-.8, .12, 0],
      radius: c,
      height: i,
      capacity: e.volume
    }), t.jsx(k, {
      from: [-.8, l + .1, 0],
      to: [-.8, 1.15, 0],
      radius: .024
    }), t.jsx(Nc, {
      at: [-.8, 1.07, 0],
      size: [.42, .1, .3]
    }), t.jsx("group", {
      visible: n().phosphorusUsed < e.phosphorus - 1e-8,
      children: t.jsx(Nt, {
        at: [-.8, 1.15, 0],
        radius: .13,
        color: "#973d34",
        amount: (e.phosphorus - n().phosphorusUsed) / e.phosphorus
      })
    }), t.jsx(Ar, {
      at: [-.8, 1.2, 0],
      time: s,
      size: .7,
      on: () => n().progress > 0 && n().progress < .45
    }), t.jsx(wt, {
      time: s,
      base: [-.8, 1.35, 0],
      radius: .4,
      height: Math.max(.1, l - 1.35),
      color: "#e5e6df",
      count: 50,
      kind: "dust",
      active: () => n().progress > .08 && n().progress < .65
    }), t.jsx(ye, {
      points: [[-.4, l - .1, 0], [-.4, l + .4, 0], [.3, l + .4, 0], [.5, .6, 0], [1.6, .12, 0]]
    }), t.jsxs("mesh", {
      position: [.55, 1.25, 0],
      onClick: So(() => o("sealed", 1 - e.sealed)),
      children: [t.jsx("boxGeometry", {
        args: [.2, .13, .16]
      }), t.jsx("meshStandardMaterial", {
        color: e.sealed === 1 ? "#769b8f" : "#c67360"
      })]
    }), t.jsx(Pe, {
      at: [1.6, .75, 0],
      radius: .65,
      height: 1.5
    }), t.jsx("group", {
      position: [1.6, .04, 0],
      children: t.jsx(tt, {
        radius: .61,
        height: 1.42,
        fill: () => bm(e.volume, n().water).reservoirFraction
      })
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-.8, 3.25, 0],
        children: ["封闭空气 · 初始 ", e.volume, " mL"]
      }), t.jsx(y, {
        at: [1.6, 2.12, 0],
        children: "外部供水 · 冷却后读数"
      }), t.jsx(y, {
        at: [-.8, .2, 1.1],
        children: n().valid ? "已回到初温 · 等压取样" : "燃烧 / 冷却中不读体积分数"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "燃烧 → 冷却 → 读数",
      x: 1.2
    })]
  });
}
const Scene = G7;

export { Scene };
export default Scene;
