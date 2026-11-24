// 3D 交互场景组件：酒精灯的火焰 (chem-alcohol-flame)
import { Dt, Ge, Ps, U, f0, j, k, t, y } from "../../../_shared/runtime.js";
import { k5 } from "./model.js";

function GM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = k5(e, s.current),
    i = [1.13, 1.4, 1.73][e.zone];
  return t.jsxs(Dt, {
    width: 7.6,
    children: [t.jsxs("group", {
      scale: 1.8,
      children: [t.jsx(f0, {
        time: s,
        on: !1,
        onClick: () => o("lit", 1 - e.lit)
      }), e.lit === 1 && t.jsxs("group", {
        position: [0, .51, 0],
        children: [t.jsxs("mesh", {
          position: [0, .24, 0],
          scale: [.95, 2.7, .95],
          children: [t.jsx("sphereGeometry", {
            args: [.14, 40, 24]
          }), t.jsx("meshBasicMaterial", {
            color: "#81a9e5",
            transparent: !0,
            opacity: .3,
            depthWrite: !1
          })]
        }), t.jsxs("mesh", {
          position: [0, .18, 0],
          scale: [.7, 2.1, .7],
          children: [t.jsx("sphereGeometry", {
            args: [.12, 32, 24]
          }), t.jsx("meshBasicMaterial", {
            color: "#ffe1a4",
            transparent: !0,
            opacity: .8
          })]
        }), t.jsxs("mesh", {
          position: [0, .1, .02],
          scale: [.6, 1.5, .6],
          children: [t.jsx("sphereGeometry", {
            args: [.09, 32, 24]
          }), t.jsx("meshBasicMaterial", {
            color: "#647c94"
          })]
        })]
      })]
    }), t.jsx(k, {
      from: [-.9, i, .06],
      to: [2.6, i, .06],
      radius: .045,
      color: "#b8a075"
    }), n.mark && t.jsx(k, {
      from: [-.15, i, .06],
      to: [.2, i, .06],
      radius: .047,
      color: e.zone === 2 ? "#282a28" : e.zone === 1 ? "#625044" : "#9a8564"
    }), t.jsx(Ge, {
      x: 2.3,
      height: 2.8,
      clampAt: i,
      arm: 0
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.3, 2.8, 0],
        children: "外焰 · 通常温度较高"
      }), t.jsx(y, {
        at: [-1.4, 1.95, 0],
        children: "内焰"
      }), t.jsx(y, {
        at: [-1.35, 1.2, 0],
        children: "焰心"
      }), t.jsx(y, {
        at: [1.55, 3.65, 0],
        children: "等时接触 · 木条炭化比较"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "移动木条接触区域",
      onClick: () => o("zone", (e.zone + 1) % 3)
    }), t.jsx(Ps, {
      release: a,
      label: "比较炭化"
    })]
  });
}
const Scene = props => j.createElement(GM, {
  ...props,
  kind: "chem-alcohol-flame"
});

export { Scene };
export default Scene;
