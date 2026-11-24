// 3D 交互场景组件：过氧化钠吸收二氧化碳并放出氧气 (chem-peroxide-co2)
import { Ar, B, Ge, L5, Li, Mt, Nc, Nt, Pe, Ta, U, dt, k, ko, t, y, ye } from "../../../_shared/runtime.js";
import { Rh } from "./model.js";

function d7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => Rh(e, s.current),
    i = n();
  return t.jsxs(ko, {
    width: 9.7,
    children: [t.jsx(Mt, {
      at: [-3.7, 0, 0],
      text: "干 CO₂",
      color: "#647b7e",
      onClick: () => o("flow", 1 - e.flow)
    }), t.jsx(ye, {
      points: [[-3.7, .93, 0], [-3.7, 1.35, 0], [-2.9, 1.35, 0]]
    }), t.jsxs("group", {
      position: [-1.8, 1.35, 0],
      rotation: [0, 0, Math.PI / 2],
      onClick: L5(a),
      children: [t.jsx(Pe, {
        radius: .25,
        height: 2.3
      }), t.jsx(dt, {
        at: [0, -1.15, 0],
        radius: .24
      }), t.jsx(dt, {
        at: [0, 1.15, 0],
        radius: .24
      })]
    }), t.jsx(Ge, {
      x: -2.7,
      height: 2,
      clampAt: 1.35,
      z: -.58
    }), t.jsx(Ge, {
      x: -.9,
      height: 2,
      clampAt: 1.35,
      z: -.58
    }), t.jsx(Nc, {
      at: [-1.8, 1.21, 0],
      size: [1.25, .06, .3]
    }), t.jsx("group", {
      position: [-1.8, 1.25, 0],
      scale: [2, .22, .55],
      children: t.jsx(Nt, {
        radius: .23,
        color: "#" + new B("#d0c183").lerp(new B("#dbdfd3"), 1 - i.remaining / e.mass).getHexString()
      })
    }), t.jsx(ye, {
      points: [[-.65, 1.35, 0], [-.35, 1.35, 0], [.05, 1.02, 0], [.54, 1.02, 0]]
    }), t.jsx(Li, {
      at: [.7, 1.02, 0],
      volume: () => n().outletVolume,
      capacity: 250
    }), t.jsx(k, {
      from: [3.8, .1, .3],
      to: [3.8, 1.15, .3],
      radius: .035,
      color: "#9f7850"
    }), t.jsxs("mesh", {
      position: [3.8, 1.17, .3],
      children: [t.jsx("sphereGeometry", {
        args: [.05, 16, 12]
      }), t.jsx("meshStandardMaterial", {
        color: e.test && i.progress === 1 ? "#e49953" : "#443e36",
        emissive: e.test && i.progress === 1 ? "#b94f20" : "#000000"
      })]
    }), t.jsx(Ar, {
      at: [3.8, 1.17, .3],
      time: s,
      size: .5,
      on: () => e.test === 1 && n().progress === 1 && n().pure
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.8, 2.3, 0],
        children: "Na₂O₂ → Na₂CO₃ · 干燥条件"
      }), t.jsx(y, {
        at: [1.8, 2.6, 0],
        children: "出口总体积含 O₂ 与未反应 CO₂"
      }), t.jsx(y, {
        at: [3.8, 1.95, .3],
        children: "取样检验 · 非反应管内点燃"
      })]
    }), t.jsx(U, {
      at: [-1.8, .08, 1.35],
      label: "通入 / 停止 CO₂",
      onClick: () => o("flow", 1 - e.flow)
    }), t.jsx(Ta, {
      release: a,
      label: "开始吸收与放氧",
      x: 1.5
    })]
  });
}
const Scene = d7;

export { Scene };
export default Scene;
