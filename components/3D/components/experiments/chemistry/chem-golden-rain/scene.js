// 3D 交互场景组件：碘化铅的溶解与冷却结晶 (chem-golden-rain)
import { Ao, Mt, Nt, Oa, Pe, Qo, R, t, tt, wt, y } from "../../../_shared/runtime.js";
import { vh } from "./model.js";

function N7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => vh(e, s.current),
    i = n(),
    l = 2.6 * e.volume / 250;
  return t.jsxs(Ao, {
    width: 6.6,
    children: [t.jsx(R, {
      at: [0, .12, 0],
      size: [2.8, .24, 2.1],
      color: "#697879"
    }), t.jsxs("mesh", {
      position: [0, .26, 0],
      children: [t.jsx("boxGeometry", {
        args: [2.5, .04, 1.8]
      }), t.jsx("meshStandardMaterial", {
        color: "#d7d9cd",
        roughness: .35
      })]
    }), t.jsx(Pe, {
      at: [0, 1.58, 0],
      radius: .78,
      height: 2.6,
      onClick: a
    }), t.jsx("group", {
      position: [0, .31, 0],
      children: t.jsx(tt, {
        radius: .74,
        height: l,
        fill: 1,
        color: "#bfd8da"
      })
    }), t.jsx(Oa, {
      at: [0, .31, 0],
      radius: .78,
      height: 2.6,
      capacity: 250
    }), t.jsx(wt, {
      time: s,
      kind: "crystals",
      color: "#f3c94d",
      base: [0, .33, 0],
      radius: .6,
      height: Math.max(.1, l - .1),
      count: 100,
      density: () => n().solid / .256,
      active: () => n().solid > .004
    }), t.jsx("group", {
      position: [0, .32, 0],
      scale: [1, Math.max(.001, .12 * i.solid / .28), 1],
      children: t.jsx(Nt, {
        color: "#d9ac32",
        radius: .57
      })
    }), t.jsx(Mt, {
      at: [-2, 0, -.1],
      text: "Pb(NO₃)₂",
      color: "#6d7676",
      onClick: () => o("mass", Math.min(.3, Math.round((e.mass + .05) * 100) / 100))
    }), t.jsx(Mt, {
      at: [2, 0, -.1],
      text: "KI",
      color: "#6d7676",
      onClick: () => o("cycle", (e.cycle + 1) % 3)
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 3.3, 0],
        children: "PbI₂ · 热溶冷析"
      }), t.jsx(y, {
        at: [0, .6, 1.05],
        children: i.hot === 1 ? "热水参考端点：无色溶液" : i.hot === 0 ? "冷水参考端点：金黄色晶片" : "温变 / 结晶过渡示意"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "播放所选温变过程",
      x: 1.1
    })]
  });
}
const Scene = N7;

export { Scene };
export default Scene;
