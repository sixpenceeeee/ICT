// 3D 交互场景组件：水触发铝粉与碘的放热反应 (chem-water-smoke)
import { Ar, D5, Ge, Jl, Mt, Nt, Pn, R, Ta, j, ko, oe, t, y } from "../../../_shared/runtime.js";
import { Ch } from "./model.js";

function t7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Ch(e, s.current),
    i = j.useRef(null);
  return oe(() => {
    if (i.current) {
      const l = n().progress;
      i.current.visible = e.water === 1 && l > .01 && l < .17, i.current.position.y = 2.44 - (l - .01) / .16 * 1.95;
    }
  }), t.jsxs(ko, {
    width: 7.6,
    children: [t.jsx(R, {
      at: [0, .12, 0],
      size: [2.1, .24, 1.75],
      color: "#718086"
    }), t.jsx(D5, {
      at: [0, .24, 0]
    }), t.jsx("group", {
      position: [0, .41, 0],
      scale: [1, .35, 1],
      children: t.jsx(Nt, {
        radius: .38,
        amount: .55,
        color: n().progress > .8 && n().works ? "#cac9ba" : e.iodine === 1 ? "#4d4057" : "#9eaaa8"
      })
    }), t.jsx(Ge, {
      x: -.85,
      height: 3.4,
      clampAt: 2.83,
      arm: .85,
      z: -.65
    }), t.jsx(Pn, {
      at: [0, 2.7, 0],
      onClick: () => o("water", 1 - e.water)
    }), t.jsxs("mesh", {
      ref: i,
      position: [0, 2.44, 0],
      scale: [.75, 1.2, .75],
      children: [t.jsx("sphereGeometry", {
        args: [.065, 20, 16]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b0d9df",
        transparent: !0,
        opacity: .8,
        roughness: .1
      })]
    }), t.jsx(Jl, {
      at: [0, .45, 0],
      time: s,
      amount: () => n().vapour,
      color: "#a16cba",
      height: 2,
      radius: .65
    }), t.jsx(Jl, {
      at: [0, .5, 0],
      time: s,
      amount: () => n().activity * .5,
      color: "#d9d9cb",
      height: 1.4,
      radius: .38
    }), t.jsx(Ar, {
      at: [0, .42, 0],
      time: s,
      size: .65,
      on: () => n().activity > .55
    }), t.jsx(Mt, {
      at: [-2.25, 0, 0],
      text: "Al",
      color: "#a6adad",
      onClick: () => o("aluminium", 1 - e.aluminium)
    }), t.jsx(Mt, {
      at: [2.25, 0, 0],
      text: "I₂",
      color: "#53415e",
      onClick: () => o("iodine", 1 - e.iodine)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 4.05, 0],
        children: "铝 / 碘 · 滴水触发版本"
      }), t.jsx(y, {
        at: [0, .3, 1],
        children: "紫色碘蒸气 · 浅色烟雾"
      })]
    }), t.jsx(Ta, {
      release: a,
      label: "滴水并观察"
    })]
  });
}
const Scene = t7;

export { Scene };
export default Scene;
