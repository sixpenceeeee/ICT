// 3D 交互场景组件：检查装置气密性 (chem-airtightness)
import { Dt, Ge, Ps, U, Xo, bn, dt, j, t, wt, y, ye } from "../../../_shared/runtime.js";
import { I5 } from "./model.js";

function HM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => I5(e, s.current),
    i = n();
  return t.jsxs(Dt, {
    width: 8,
    children: [t.jsx(Xo, {
      at: [-1.8, 0, 0],
      fill: 0,
      onClick: () => o("warm", 1 - e.warm)
    }), t.jsx(dt, {
      at: [-1.8, 1.88, 0],
      radius: .25,
      onClick: () => o("sealed", 1 - e.sealed)
    }), t.jsx(ye, {
      points: [[-1.8, 1.8, 0], [-1.8, 2.25, 0], [1.5, 2.25, 0], [1.5, .3, 0]]
    }), t.jsx(bn, {
      x: 1.5,
      fill: .4
    }), t.jsx(ye, {
      points: [[1.5, .3, 0], [1.5, .792 + i.column * .65, 0]],
      radius: .027,
      color: "#79b7cd"
    }), t.jsx(wt, {
      time: s,
      base: [1.5, .3, 0],
      height: .5,
      radius: .08,
      active: () => n().bubble
    }), t.jsxs("mesh", {
      position: [-1.8, .65, 0],
      visible: e.warm === 1 && i.progress > 0 && i.progress < .55,
      children: [t.jsx("sphereGeometry", {
        args: [.8, 32, 24]
      }), t.jsx("meshBasicMaterial", {
        color: "#d6a36d",
        transparent: !0,
        opacity: .08,
        depthWrite: !1
      })]
    }), t.jsx(Ge, {
      x: .2,
      height: 2.8,
      clampAt: 2.25,
      arm: 1.3
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.8, 3.2, 0],
        children: e.warm ? "温热 → 冷却" : "未温热对照"
      }), t.jsx(y, {
        at: [1.5, 3.1, 0],
        children: "导管口浸水 · 冷却后回吸"
      }), t.jsx(y, {
        at: [1.6, 1.1, 1],
        children: "液柱高度仅示意"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "密封 / 漏气",
      onClick: () => o("sealed", 1 - e.sealed)
    }), t.jsx(Ps, {
      release: a,
      label: "温热后冷却"
    })]
  });
}
const Scene = props => j.createElement(HM, {
  ...props,
  kind: "chem-airtightness"
});

export { Scene };
export default Scene;
