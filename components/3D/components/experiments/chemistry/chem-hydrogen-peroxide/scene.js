// 3D 交互场景组件：探究二氧化锰对过氧化氢分解的催化作用 (chem-hydrogen-peroxide)
import { $i, Dt, Ge, Li, Mt, Nt, Qt, U, Xo, dt, j, k, oe, t, wt, y, ye } from "../../../_shared/runtime.js";
import { ou } from "./model.js";

function MM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => ou(e, s.current);
  n();
  const i = j.useRef(null);
  return oe(() => {
    i.current && (i.current.position.y = e.contact === 1 ? .25 : 1.35);
  }), t.jsxs(Dt, {
    width: 9,
    children: [t.jsx(Xo, {
      at: [-2.5, 0, 0],
      fill: .25 + e.solution * .06
    }), t.jsx(dt, {
      at: [-2.5, 1.88, 0],
      radius: .25
    }), t.jsxs("group", {
      ref: i,
      position: [-2.5, e.contact === 1 ? .25 : 1.35, 0],
      onClick: l => {
        l.stopPropagation(), o("contact", 1 - e.contact);
      },
      children: [t.jsxs("mesh", {
        position: [0, .06, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.16, .16, .12, 32, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          ...Qt
        })]
      }), t.jsxs("mesh", {
        rotation: [-Math.PI / 2, 0, 0],
        children: [t.jsx("circleGeometry", {
          args: [.16, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#8c9491",
          wireframe: !0
        })]
      }), e.catalyst === 1 && t.jsx(Nt, {
        at: [0, .025, 0],
        radius: .13,
        amount: .2,
        color: "#353b39"
      }), t.jsx(k, {
        from: [.13, .1, 0],
        to: [.13, 1.9 - (e.contact === 1 ? .25 : 1.35), 0],
        radius: .014
      })]
    }), t.jsx(wt, {
      time: s,
      base: [-2.5, .3, 0],
      height: .6,
      radius: .3,
      active: () => n().active
    }), t.jsx(ye, {
      points: [[-2.4, 1.8, 0], [-2.4, 2.25, 0], [.4, 2.25, 0], [.84, 1.02, 0]]
    }), t.jsx(Li, {
      at: [1, 1.02, 0],
      volume: () => n().volume,
      capacity: 250
    }), t.jsx(Mt, {
      at: [-3.6, 0, -.15],
      text: "MnO₂",
      color: "#53605a",
      onClick: () => o("catalyst", 1 - e.catalyst)
    }), t.jsx(Ge, {
      x: -1.3,
      height: 3,
      clampAt: 1.9,
      arm: -1.2
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-2.5, 3.3, 0],
        children: ["H₂O₂ ", e.percent, "% · ", e.solution, " g溶液"]
      }), t.jsx(y, {
        at: [-2.5, .45, 1],
        children: "MnO₂保留 · 可切换接触"
      }), t.jsx(y, {
        at: [2, 2.6, 0],
        children: "250 mL · 自由活塞 · 理论干气"
      })]
    }), t.jsx(U, {
      at: [-1.6, .08, 1.4],
      label: "升起 / 降下催化剂",
      onClick: () => o("contact", 1 - e.contact)
    }), t.jsx($i, {
      release: a,
      label: "接触后观察分解"
    })]
  });
}
const Scene = props => j.createElement(MM, {
  ...props,
  kind: "chem-hydrogen-peroxide"
});

export { Scene };
export default Scene;
