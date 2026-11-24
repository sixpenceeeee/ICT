// 3D 交互场景组件：铜与氧气反应前后质量的测定 (chem-copper-mass)
import { B, D5, Gj, Nt, Pe, Ta, U, dt, j, ko, oe, t, x0, y } from "../../../_shared/runtime.js";
import { kh } from "./model.js";

function r7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => kh(e, s.current),
    i = n(),
    l = j.useRef(null),
    c = Math.cbrt(e.oxygen / 200),
    d = .6 * c,
    u = 1.7 * c,
    h = new B("#bd7951").lerp(new B("#242b2d"), 1 - i.copperLeft / e.mass);
  return oe(() => {
    if (l.current) {
      const m = Math.min(1, Math.max(0, (n().progress - .75) / .25));
      l.current.position.set(-1.8 + 3.6 * m, .4 + .06 * m, 0);
    }
  }), t.jsxs(ko, {
    width: 8.5,
    children: [t.jsx(x0, {
      at: [-1.8, 0, 0],
      on: e.heat === 1 && i.progress > 0 && i.progress < .6,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(Gj, {
      at: [1.8, 0, 0],
      text: i.valid ? i.systemMass.toFixed(3) + " g" : "冷却后称量",
      onClick: a
    }), t.jsxs("group", {
      ref: l,
      position: [-1.8, .4, 0],
      children: [t.jsx(Pe, {
        at: [0, u / 2, 0],
        radius: d,
        height: u
      }), e.system === 1 && t.jsx(dt, {
        at: [0, u, 0],
        radius: d
      }), t.jsx(D5, {
        radius: Math.min(.48, d - .05)
      }), t.jsx("group", {
        position: [0, .16, 0],
        scale: [1, .12, 1],
        children: t.jsx(Nt, {
          color: "#" + h.getHexString(),
          radius: Math.min(.4, d - .1),
          amount: e.mass / 2
        })
      }), r && t.jsx(y, {
        at: [0, u + .45, 0],
        children: e.system === 1 ? `密闭纯氧 · 初始 ${e.oxygen} mL` : "与空气相通 · 氧足量近似"
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.8, 3.45, 0],
        children: "红色铜 → 黑色 CuO"
      }), t.jsx(y, {
        at: [1.8, 1.1, 1],
        children: "容器皮重 50.000 g · 冷却后读数"
      })]
    }), t.jsx(U, {
      at: [-2.05, .08, 1.35],
      label: "切换开放 / 密闭",
      onClick: () => o("system", 1 - e.system)
    }), t.jsx(Ta, {
      release: a,
      label: "加热 → 冷却 → 称量",
      x: 1.6
    })]
  });
}
const Scene = r7;

export { Scene };
export default Scene;
