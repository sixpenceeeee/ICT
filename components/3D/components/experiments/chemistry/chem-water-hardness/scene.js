// 3D 交互场景组件：用肥皂水区分软水和硬水 (chem-water-hardness)
import { $i, Dt, Ge, Lx, Mt, Nt, Pe, Pn, R, SM, U, dt, j, oe, t, tt, y } from "../../../_shared/runtime.js";
import { bc } from "./model.js";

function CM({
  p: e,
  time: s,
  guides: r,
  change: o,
  release: a
}) {
  const n = () => bc(e, s.current),
    i = n(),
    l = bc({
      ...e,
      sample: 0
    }, s.current),
    c = j.useRef(null),
    d = j.useRef(null);
  return oe(() => {
    const u = n().progress;
    c.current?.children.forEach((h, m) => {
      h.rotation.z = n().shaking ? .06 * Math.sin(s.current * 20 + m) : 0;
    }), d.current && (d.current.visible = e.soap > 0 && u > .05 && u < .18, d.current.children.forEach(h => {
      h.position.y = 2.89 - .49 * Math.min(1, Math.max(0, (u - .05) / .13));
    }));
  }), t.jsxs(Dt, {
    width: 8.1,
    children: [t.jsx(Lx, {}), t.jsx("group", {
      ref: c,
      children: [-1.4, 1.4].map((u, h) => {
        const m = h === 0 ? l : i;
        return t.jsxs("group", {
          position: [u, .2, 0],
          children: [t.jsx(Pe, {
            at: [0, 1.1, 0],
            radius: .34,
            height: 2.2
          }), t.jsx("group", {
            position: [0, .04, 0],
            children: t.jsx(tt, {
              radius: .3,
              height: 2.1,
              fill: .42
            })
          }), t.jsx(dt, {
            at: i.progress >= .2 ? [0, 2.22, 0] : [.6, .04, 0],
            radius: .34
          }), t.jsx(SM, {
            at: [0, .94, 0],
            amount: m.foam
          }), m.scum && Array.from({
            length: 20
          }, (f, x) => t.jsxs("mesh", {
            position: [Math.sin(x * 8.3) * .22, .12 + x % 6 * .12, Math.cos(x * 4.1) * .22],
            scale: [1, .4, 1],
            children: [t.jsx("sphereGeometry", {
              args: [.035, 12, 10]
            }), t.jsx("meshStandardMaterial", {
              color: "#d8ded0",
              roughness: .8
            })]
          }, x))]
        }, u);
      })
    }), t.jsx(Mt, {
      at: [-3.15, 0, 0],
      text: "SOAP",
      color: "#7e8a70",
      onClick: () => o("soap", (e.soap + 1) % 3)
    }), [-1.4, 1.4].map(u => t.jsx(Pn, {
      at: [u, 3.15, 0],
      onClick: a
    }, u)), t.jsx(Ge, {
      x: 2.6,
      height: 4.1,
      clampAt: 3.7,
      arm: -1.2
    }), t.jsx(Ge, {
      x: -2.6,
      height: 4.1,
      clampAt: 3.7,
      arm: 1.2
    }), t.jsx("group", {
      ref: d,
      children: [-1.4, 1.4].map(u => t.jsxs("mesh", {
        position: [u, 2.89, 0],
        scale: [1, 1.5, 1],
        children: [t.jsx("sphereGeometry", {
          args: [.045, 16, 12]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#c2d9cc",
          transparent: !0,
          opacity: .65
        })]
      }, u))
    }), e.sample === 1 && e.boiled === 1 && t.jsxs(t.Fragment, {
      children: [t.jsx(R, {
        at: [3, .05, -.8],
        size: [.65, .1, .55],
        color: "#b9b5a3"
      }), t.jsx(Nt, {
        at: [3, .11, -.8],
        color: "#d7d6c8",
        radius: .21,
        amount: .15
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-1.4, 3.1, 0],
        children: "软水对照 · 等体积"
      }), t.jsxs(y, {
        at: [1.4, 4.55, 0],
        children: ["待检水 · ", e.boiled ? "已煮沸、冷却、分离" : "未预处理"]
      }), t.jsxs(y, {
        at: [1.4, 1, 1.1],
        children: [i.hard ? "Ca²⁺ / Mg²⁺耗皂 · 皂垢" : "此对照易起泡", " · 泡沫定性示意"]
      })]
    }), t.jsx(U, {
      at: [-1.7, .08, 1.4],
      label: "切换待检水样",
      onClick: () => o("sample", (e.sample + 1) % 3)
    }), t.jsx($i, {
      release: a,
      label: "加等量皂液并振荡"
    })]
  });
}
const Scene = props => j.createElement(CM, {
  ...props,
  kind: "chem-water-hardness"
});

export { Scene };
export default Scene;
