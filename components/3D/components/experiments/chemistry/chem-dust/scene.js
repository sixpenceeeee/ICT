// 3D 交互场景组件：粉尘爆炸 (chem-dust)
import { Ao, Ar, Nt, Qo, So, j, oe, t, wt, y, ye } from "../../../_shared/runtime.js";
import { jh } from "./model.js";

function T7({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = j.useRef(null),
    i = () => jh(e, s.current);
  return oe(() => {
    n.current && (n.current.position.set(e.closed === 1 ? 0 : 1.8, e.closed === 1 ? 2.3 + i().lidLift : .12, 0), n.current.rotation.z = e.closed === 1 ? i().lidLift * .28 : 0);
  }), t.jsxs(Ao, {
    width: 6.2,
    children: [t.jsxs("mesh", {
      position: [0, 1.18, 0],
      rotation: [0, Math.PI * .4, 0],
      castShadow: !0,
      children: [t.jsx("cylinderGeometry", {
        args: [1, 1, 2.25, 64, 1, !0, 0, Math.PI * 1.45]
      }), t.jsx("meshStandardMaterial", {
        color: "#76888a",
        metalness: .75,
        roughness: .28,
        side: 2
      })]
    }), t.jsxs("mesh", {
      position: [0, .05, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [1, 1, .1, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#798888",
        metalness: .7,
        roughness: .3
      })]
    }), t.jsx("group", {
      ref: n,
      children: t.jsxs("mesh", {
        onClick: So(() => o("closed", 1 - e.closed)),
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [1.04, 1.04, .09, 64]
        }), t.jsx("meshStandardMaterial", {
          color: "#8c9998",
          metalness: .75,
          roughness: .26
        })]
      })
    }), t.jsxs("mesh", {
      position: [-.42, .35, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.1, .1, .55, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#ded0a5",
        roughness: .8
      })]
    }), t.jsx(Ar, {
      at: [-.42, .63, 0],
      time: s,
      on: e.ignition === 1,
      size: .6
    }), t.jsx(Nt, {
      at: [.35, .1, 0],
      radius: .3,
      color: "#d8c6a0"
    }), t.jsx(wt, {
      time: s,
      base: [.2, .35, 0],
      radius: .63,
      height: 1.5,
      kind: "dust",
      color: "#d5c9a7",
      count: 100,
      active: () => e.dispersed === 1 && i().progress > .08 && i().progress < .72
    }), t.jsx(Ar, {
      at: [0, .65, 0],
      time: s,
      on: () => i().flash > 0,
      size: 1.8
    }), t.jsx(ye, {
      points: [[.35, .2, 0], [.4, .2, -.5], [1.3, .1, -.5], [2, .12, 0]],
      radius: .05,
      color: "#465e62"
    }), t.jsxs("mesh", {
      position: [2, .16, 0],
      onClick: So(() => o("dispersed", 1 - e.dispersed)),
      children: [t.jsx("sphereGeometry", {
        args: [.24, 32, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#4f797a",
        roughness: .75
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [0, 3.85, 0],
        children: "剖面示意 · 只比较现象"
      }), t.jsx(y, {
        at: [1.95, .7, 0],
        children: "分散 / 成堆对照"
      })]
    }), t.jsx(Qo, {
      release: a,
      label: "演示所选条件",
      x: .9
    })]
  });
}
const Scene = T7;

export { Scene };
export default Scene;
