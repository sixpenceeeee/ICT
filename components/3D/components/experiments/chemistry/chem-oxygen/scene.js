// 3D 交互场景组件：高锰酸钾分解制取氧气 (chem-oxygen)
import { Ao, B, Ge, Nt, Oa, Pe, Qo, So, bd, dt, f0, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { xh } from "./model.js";

function _7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => xh(e, s.current),
    i = n();
  return t.jsxs(Ao, {
    children: [t.jsx(Ge, {
      x: -1.6,
      z: -.6,
      height: 2.5,
      clampAt: 1.3
    }), t.jsxs("group", {
      position: [-1.95, 1.3, 0],
      rotation: [0, 0, Math.PI / 2 - .08],
      onClick: So(a),
      children: [t.jsx(Pe, {
        radius: .23,
        height: 2.2,
        closedTop: !0
      }), t.jsx(dt, {
        at: [0, -1.11, 0],
        radius: .225,
        height: .14
      }), t.jsxs("mesh", {
        position: [0, -.91, 0],
        children: [t.jsx("sphereGeometry", {
          args: [.185, 18, 16]
        }), t.jsx("meshStandardMaterial", {
          color: "#d8d5c8",
          roughness: 1
        })]
      })]
    }), t.jsx("group", {
      position: [-2.55, 1.155, 0],
      rotation: [0, 0, -.08],
      scale: [1.8, .35, .5],
      children: t.jsx(Nt, {
        radius: .16,
        color: "#" + new B("#66364f").lerp(new B("#394b39"), i.extent).getHexString(),
        amount: e.mass / 2
      })
    }), t.jsx(f0, {
      at: [-2.55, .18, 0],
      time: s,
      on: e.heat === 1,
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(ye, {
      points: [[-.72, 1.21, 0], [-.35, 1.22, 0], [.05, 1.03, 0], [.7, .48, 0], [1.6, .48, 0], [1.6, .67, 0]]
    }), t.jsx(Pe, {
      at: [1.7, .51, 0],
      radius: 1.12,
      height: 1.02
    }), t.jsx("group", {
      position: [1.7, .03, 0],
      children: t.jsx(tt, {
        radius: 1.08,
        height: .94,
        fill: () => bd(n().volume).outsideFraction
      })
    }), t.jsx(Pe, {
      at: [1.7, 1.64, 0],
      radius: .41,
      height: 2.2,
      closedTop: !0,
      onClick: a
    }), t.jsx("group", {
      position: [1.7, .56, 0],
      children: t.jsx(tt, {
        radius: .38,
        height: 2.16,
        fill: () => 1 - n().volume / 200
      })
    }), t.jsx(Oa, {
      at: [1.7, .56, 0],
      radius: .41,
      height: 2.16,
      capacity: 200,
      inverted: !0
    }), t.jsx(wt, {
      time: s,
      base: [1.6, .62, 0],
      radius: .06,
      height: () => Math.max(.05, 2.1 * (1 - n().volume / 200)),
      active: () => n().extent > 0 && n().extent < 1 && e.heat === 1
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.95, 1.95, 0],
        children: ["KMnO₄ · ", e.mass.toFixed(1), " g"]
      }), t.jsx(y, {
        at: [1.7, 3.07, 0],
        children: "排水集气 · 无色 O₂"
      }), t.jsx(y, {
        at: [-.1, .26, .65],
        children: "试管口棉团 · 阻挡粉末"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "开始加热分解"
    })]
  });
}
const Scene = _7;

export { Scene };
export default Scene;
