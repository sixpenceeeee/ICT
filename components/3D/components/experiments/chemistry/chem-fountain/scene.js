// 3D 交互场景组件：氨气的溶解性与喷泉现象 (chem-fountain)
import { Ao, Ge, Nx, Pe, Qo, So, Tx, dt, k, t, tt, wt, y, ye } from "../../../_shared/runtime.js";
import { Sh } from "./model.js";

function U7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Sh(e, s.current),
    i = [0, 3.1, 0];
  return t.jsxs(Ao, {
    width: 6.7,
    children: [t.jsx(Nx, {
      at: i,
      radius: .85,
      fill: () => n().fill,
      color: () => n().pink ? "#d06a94" : "#95bcc7"
    }), t.jsx(Pe, {
      at: [0, (3.1 - Math.sqrt(.85 ** 2 - .24 ** 2) + 1.88) / 2, 0],
      radius: .24,
      height: 3.1 - Math.sqrt(.85 ** 2 - .24 ** 2) - 1.88
    }), t.jsx(dt, {
      at: [0, 1.88, 0],
      radius: .24,
      height: .16,
      onClick: () => o("sealed", 1 - e.sealed)
    }), t.jsx(ye, {
      points: [[0, .12, 0], [0, 1.4, 0], [0, 1.9, 0], [0, 2.8, 0], [0, 3.15, 0]],
      radius: .055
    }), t.jsx(Pe, {
      at: [0, .5, 0],
      radius: 1.05,
      height: 1
    }), t.jsx("group", {
      position: [0, .04, 0],
      children: t.jsx(tt, {
        radius: 1,
        height: .92,
        fill: () => Tx(n().fill).reservoirFraction
      })
    }), t.jsx(Ge, {
      x: -1.55,
      height: 4.4,
      clampAt: 2.15,
      arm: 1.55,
      z: -.65
    }), t.jsx(wt, {
      time: s,
      base: [0, 3.15, 0],
      height: .48,
      radius: .17,
      color: n().pink ? "#df87ab" : "#bbdce7",
      count: 50,
      active: () => n().jet
    }), n().jet && [-1, 1].map(l => t.jsx(ye, {
      points: [[0, 3.15, 0], [l * .15, 3.62, 0], [l * .42, 3.3, 0], [l * .5, 2.8, 0]],
      radius: .018,
      color: n().pink ? "#e187ad" : "#b7d7de"
    }, l)), t.jsxs("mesh", {
      position: [1.5, .3, 0],
      rotation: [0, 0, -Math.PI / 4],
      onClick: So(() => o("trigger", 1 - e.trigger)),
      children: [t.jsx("cylinderGeometry", {
        args: [.12, .12, .65, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#cadbdc",
        transparent: !0,
        opacity: .6
      })]
    }), t.jsx(k, {
      from: [1.76, .58, 0],
      to: [1.98, .8, 0],
      radius: .04
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 4.45, 0],
        children: e.gas === 0 ? "NH₃ · 氨气" : "N₂ · 氮气对照"
      }), t.jsx(y, {
        at: [0, .15, 1.28],
        children: "压差驱动喷水 · 液位 / 速率为定性示意"
      }), t.jsx(y, {
        at: [1.9, 1.15, 0],
        children: "起始水滴"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "注水后观察喷泉",
      x: 1.4
    })]
  });
}
const Scene = U7;

export { Scene };
export default Scene;
