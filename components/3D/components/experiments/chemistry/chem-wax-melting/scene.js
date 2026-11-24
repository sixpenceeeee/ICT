// 3D 交互场景组件：石蜡的熔化 (chem-wax-melting)
import { Ge, Pe, Ta, U, k, ko, t, tt, x0, y } from "../../../_shared/runtime.js";
import { Eh } from "./model.js";

function i7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Eh(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 7.3,
    children: [t.jsx(x0, {
      on: e.heat === 1 && !(e.cycle === 1 && i.progress > .55),
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(Pe, {
      at: [0, 1.25, 0],
      radius: .95,
      height: 1.7
    }), t.jsx("group", {
      position: [0, .43, 0],
      children: t.jsx(tt, {
        radius: .91,
        height: 1.25,
        fill: 1
      })
    }), t.jsx(Pe, {
      at: [0, 1.95, 0],
      radius: .3,
      height: 2.75
    }), t.jsx("group", {
      position: [0, .6, 0],
      children: t.jsx(tt, {
        radius: .26,
        height: .8,
        fill: () => n().liquid,
        color: "#e0d2a6"
      })
    }), t.jsxs("mesh", {
      position: [0, .6 + .8 * i.liquid + .4 * (1 - i.liquid), 0],
      scale: [1, Math.max(1e-4, 1 - i.liquid), 1],
      visible: i.liquid < 1 - 1e-4,
      children: [t.jsx("cylinderGeometry", {
        args: [.255, .255, .8, 40]
      }), t.jsx("meshStandardMaterial", {
        color: "#e4ddc9",
        roughness: .7
      })]
    }), t.jsx(Ge, {
      x: -1.3,
      height: 3.2,
      clampAt: 2.65,
      arm: 1.3,
      z: -.65
    }), t.jsx(k, {
      from: [.52, .62, 0],
      to: [.52, 2.75, 0],
      radius: .035,
      color: "#c4d1ce"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, 3.85, 0],
        children: [e.cycle === 1 && i.progress > .55 ? "已停热冷却 · 初始水浴" : "水浴设定", " ", e.bath, "°C · 非样品温度曲线"]
      }), t.jsx(y, {
        at: [1.25, 1.8, 0],
        children: i.phase
      })]
    }), t.jsx(U, {
      at: [-1.65, .08, 1.35],
      label: "切换水浴 50 / 70°C",
      onClick: () => o("bath", e.bath === 70 ? 50 : 70)
    }), t.jsx(Ta, {
      release: a,
      label: "观察熔化 / 凝固",
      x: 1.7
    })]
  });
}
const Scene = i7;

export { Scene };
export default Scene;
