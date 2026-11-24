// 3D 交互场景组件：叠放物体在不同接触面上的压强 (stacked-pressure)
import { Be, Ci, Kt, Me, Pi, U, eg, qo, r1, t, vs, xn, y } from "../../../_shared/runtime.js";
import { q5 } from "./model.js";

function z9({
  p: e,
  guides: s,
  change: r
}) {
  const o = q5(e.densityA, e.areaA / 1e4, e.heightA / 100, e.densityB, e.areaB / 1e4, e.heightB / 100, !!e.stacked),
    a = e.stacked ? -1.25 : 1.3,
    n = e.stacked ? vs + o.lower.height * Be : .1;
  return t.jsxs("group", {
    position: [.5, qo, 0],
    children: [t.jsx(Me, {
      width: 6.7,
      depth: 3.8
    }), t.jsx(r1, {
      x: -1.25,
      force: o.tableForce
    }), t.jsx(Ci, {
      x: -1.25,
      area: o.lower.area,
      height: o.lower.height,
      color: "#8b9f9f"
    }), t.jsx(eg, {
      x: 1.3
    }), t.jsx("group", {
      onClick: i => {
        i.stopPropagation(), r("stacked", e.stacked ? 0 : 1);
      },
      children: t.jsx(Ci, {
        x: a,
        bottom: n,
        area: o.upper.area,
        height: o.upper.height,
        color: "#ba865d"
      })
    }), t.jsx(Pi, {
      x: -1.25,
      area: o.lower.area
    }), e.stacked > 0 && t.jsx(Pi, {
      x: -1.25,
      area: o.upper.area,
      y: vs + o.lower.height * Be,
      color: "#92cbd4"
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [a, n + o.upper.height * Be + .36, 0],
        children: e.stacked ? "点击上块，移到独立托盘" : "点击上块，叠回下块上方"
      }), t.jsxs(y, {
        at: [-1.25, .62, 1.1],
        children: ["桌面 ", Kt(o.tablePressure / 1e3, 3), " kPa"]
      }), t.jsxs(y, {
        at: [1.3, 1.75, -.45],
        children: ["块间 ", Kt(o.contactPressure / 1e3, 3), " kPa"]
      }), t.jsx(y, {
        at: [1.3, .28, 1.1],
        children: "独立托盘 · 不计入左侧压力"
      })]
    }), t.jsx(xn, {
      at: [-1.25, vs + .25, Math.sqrt(o.lower.area) * Be / 2 + .012],
      text: `下块 ${Kt(o.lower.mass, 3)} kg`,
      width: 1.14,
      height: .15
    }), t.jsx(xn, {
      at: [a, n + o.upper.height * Be / 2, Math.sqrt(o.upper.area) * Be / 2 + .012],
      text: `上块 ${Kt(o.upper.mass, 3)} kg`,
      width: Math.min(.9, Math.sqrt(o.upper.area) * Be * .94),
      height: .13
    }), t.jsx(U, {
      at: [0, .08, 1.55],
      label: e.stacked ? "将上块移走" : "把上块叠回",
      onClick: () => r("stacked", e.stacked ? 0 : 1)
    })]
  });
}
const Scene = z9;

export { Scene };
export default Scene;
