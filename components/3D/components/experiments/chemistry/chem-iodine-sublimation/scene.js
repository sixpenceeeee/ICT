// 3D 交互场景组件：观察碘的升华与凝华 (chem-iodine-sublimation)
import { Jl, Nt, Pe, Ta, U, Uj, ko, t, tt, x0, y } from "../../../_shared/runtime.js";
import { Oh } from "./model.js";

function c7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Oh(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 7.4,
    children: [t.jsx(x0, {
      on: e.heat === 1 && !(e.cycle === 1 && i.progress > .6),
      onClick: () => o("heat", 1 - e.heat)
    }), t.jsx(Pe, {
      at: [0, .8, 0],
      radius: 1.02,
      height: .8
    }), t.jsx("group", {
      position: [0, .43, 0],
      children: t.jsx(tt, {
        radius: .98,
        height: .62,
        fill: 1
      })
    }), t.jsx(Pe, {
      at: [0, 1.59, 0],
      radius: .6,
      height: 2.3,
      onClick: a
    }), t.jsx(Uj, {
      at: [0, 2.76, 0],
      ice: e.cold === 1,
      onClick: () => o("cold", 1 - e.cold)
    }), t.jsx("group", {
      position: [0, .46, 0],
      scale: [1, .12 * i.solid, 1],
      children: t.jsx(Nt, {
        radius: .38,
        color: "#44304f"
      })
    }), t.jsx(Jl, {
      at: [0, .65, 0],
      time: s,
      amount: () => n().vapour * 2.4,
      color: "#a16fbe",
      height: 1.95,
      radius: .27
    }), Array.from({
      length: 26
    }, (l, c) => t.jsxs("mesh", {
      position: [Math.sin(c * 2.4) * .45, 2.655, Math.cos(c * 2.4) * .45],
      rotation: [0, c * .7, .1],
      scale: [Math.sqrt(i.deposit), Math.sqrt(i.deposit) * .35, Math.sqrt(i.deposit)],
      visible: i.deposit > 1e-4,
      children: [t.jsx("octahedronGeometry", {
        args: [.08, 0]
      }), t.jsx("meshStandardMaterial", {
        color: "#645070",
        roughness: .3,
        metalness: .2
      })]
    }, c)), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 3.7, 0],
        children: "碘蒸气遇冷 → 紫黑色晶体"
      }), t.jsx(y, {
        at: [1.85, 1.5, 0],
        children: "80°C 水浴示意 · 不越过碘的熔点"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.35],
      label: "冷面 / 无冰对照",
      onClick: () => o("cold", 1 - e.cold)
    }), t.jsx(Ta, {
      release: a,
      label: "观察升华与凝华",
      x: 1.8
    })]
  });
}
const Scene = c7;

export { Scene };
export default Scene;
