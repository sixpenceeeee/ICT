// 3D 交互场景组件：观察与描述蜡烛及其燃烧 (chem-candle-observation)
import { Ar, Dt, Ge, Jl, Kc, Ps, R, U, ae, j, k, t, y } from "../../../_shared/runtime.js";
import { R5 } from "./model.js";

function XM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => R5(e, s.current),
    i = n(),
    l = e.test === 0 ? 2.25 : 1.74;
  return t.jsxs(Dt, {
    width: 7.8,
    children: [t.jsx(R, {
      at: [-.8, .08, 0],
      size: [1.4, .16, 1.3],
      color: "#756d58"
    }), t.jsxs("mesh", {
      position: [-.8, .7, 0],
      castShadow: !0,
      onClick: Kc(() => o("lit", 1 - e.lit)),
      children: [t.jsx("cylinderGeometry", {
        args: [.22, .24, 1.1, 40]
      }), t.jsx("meshStandardMaterial", {
        color: "#e4d6b2",
        roughness: .58
      })]
    }), t.jsxs("mesh", {
      position: [-.8, 1.25, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("circleGeometry", {
        args: [.19, 32]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#d6c798",
        roughness: .12,
        transparent: !0,
        opacity: .8
      })]
    }), t.jsx(k, {
      from: [-.8, 1.25, 0],
      to: [-.8, 1.4, 0],
      radius: .025,
      color: "#36352c"
    }), t.jsx(Ar, {
      at: [-.8, 1.4, 0],
      size: 1.25,
      time: s,
      on: () => n().burning
    }), e.test !== 2 && t.jsxs(t.Fragment, {
      children: [t.jsxs("mesh", {
        position: [-.8, l, 0],
        children: [t.jsx("boxGeometry", {
          args: [1.25, .035, .85]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#bdd1d3",
          transparent: !0,
          opacity: .3,
          roughness: .15,
          depthWrite: !1
        })]
      }), t.jsx(k, {
        from: [-.8, l, -.35],
        to: [1.6, l, -.35],
        radius: .035
      }), t.jsx(Ge, {
        x: 1.6,
        height: 3.2,
        clampAt: l,
        arm: 0
      }), i.water && Array.from({
        length: 14
      }, (c, d) => t.jsxs("mesh", {
        position: [-1.23 + d % 5 * .21, l - .028, -.28 + Math.floor(d / 5) * .23],
        scale: [1, .45, 1],
        children: [t.jsx("sphereGeometry", {
          args: [.035 + d % 3 * .01, 16, 12]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#a7d3e1",
          metalness: .05,
          roughness: .07,
          transparent: !0,
          opacity: .9
        })]
      }, d)), i.soot && t.jsxs("mesh", {
        position: [-.8, l - .021, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("circleGeometry", {
          args: [.23, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#242827",
          side: ae
        })]
      })]
    }), e.test === 2 && t.jsx(Jl, {
      at: [-.8, 1.42, 0],
      time: s,
      amount: () => e.lit === 1 && n().progress >= .8 ? .55 : 0,
      color: "#e4e6df",
      radius: .25,
      height: 1.5
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-.8, 3.8, 0],
        children: ["冷干玻璃片：观察水滴", "玻璃片入内焰：观察炭黑", "熄灭后：冷凝蜡白烟"][e.test]
      }), t.jsx(y, {
        at: [-.8, .45, 1.1],
        children: "蜡熔化 → 沿芯输送 → 汽化燃烧"
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换观察方法",
      onClick: () => o("test", (e.test + 1) % 3)
    }), t.jsx(Ps, {
      release: a,
      label: "点燃并观察"
    })]
  });
}
const Scene = props => j.createElement(XM, {
  ...props,
  kind: "chem-candle-observation"
});

export { Scene };
export default Scene;
