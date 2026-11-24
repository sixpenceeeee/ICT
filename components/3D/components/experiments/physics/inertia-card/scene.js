// 3D 交互场景组件：抽卡片观察硬币的惯性 (inertia-card)
import { $5, Bo, Hi, Le, Me, R, U, W0, Yl, ae, de, j, k, ni, oe, t, y } from "../../../_shared/runtime.js";

const W2 = .012;
function j9({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const i = e.height / 100,
    l = j.useRef(null),
    c = j.useRef(null);
  return oe(() => {
    const d = $5(e.speed, e.coefficient, e.mass / 1e3, i, s.current);
    l.current && (l.current.position.x = d.cardX), c.current && c.current.position.set(d.coinX, d.coinY, 0);
  }), t.jsxs("group", {
    position: [-.75, .75, 0],
    children: [t.jsx(Me, {
      width: 6.9,
      depth: 3.7
    }), t.jsxs("group", {
      scale: 12,
      children: [[.06, .065].map((d, u) => t.jsxs("mesh", {
        position: [0, (i + W0) / 2, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [d, d, i - W0, 64, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b5e1df",
          transparent: !0,
          opacity: u ? .13 : .06,
          roughness: .13,
          side: ae,
          depthWrite: !1
        })]
      }, d)), t.jsxs("mesh", {
        position: [0, W0 / 2, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.065, .065, W0, 64]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b5e1df",
          transparent: !0,
          opacity: .23,
          roughness: .13,
          depthWrite: !1
        })]
      }), t.jsxs("mesh", {
        position: [0, i - .0025, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("torusGeometry", {
          args: [.0625, .0025, 12, 64]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#c1e5e2",
          transparent: !0,
          opacity: .58,
          roughness: .13
        })]
      }), [0, .28].map(d => t.jsxs("group", {
        children: [t.jsx(R, {
          at: [d, .008, -.11],
          size: [.04, .016, .05]
        }), t.jsx(k, {
          from: [d, .016, -.11],
          to: [d, i + .01, -.11],
          radius: .0035
        })]
      }, d)), t.jsx(k, {
        from: [0, i + .01, -.11],
        to: [.28, i + .01, -.11],
        radius: .004
      }), t.jsxs("group", {
        ref: l,
        onClick: Hi(o),
        children: [t.jsx(Bo, {
          at: [0, i + Yl / 2, 0],
          size: [.16, Yl, .145],
          color: "#b8c4c5"
        }), t.jsx(R, {
          at: [.08, i + .006, -.11],
          size: [.022, .016, .02],
          color: "#9c8350"
        }), t.jsx(k, {
          from: [.08, i + .006, -.11],
          to: [.08, i + .006, -.066],
          radius: .003
        }), t.jsx(Bo, {
          at: [.078, i + .004, 0],
          size: [.012, .004, .14],
          color: "#b89a6a"
        })]
      }), t.jsxs("group", {
        ref: c,
        position: [0, i + Yl + ni / 2, 0],
        children: [t.jsxs("mesh", {
          castShadow: !0,
          children: [t.jsx("cylinderGeometry", {
            args: [W2, W2, ni, 56]
          }), t.jsx("meshStandardMaterial", {
            color: "#caa05e",
            metalness: .8,
            roughness: .26
          })]
        }), t.jsxs("mesh", {
          position: [0, ni / 2 + 1e-4, 0],
          rotation: [-Math.PI / 2, 0, 0],
          children: [t.jsx("ringGeometry", {
            args: [.0095, .0105, 48]
          }), t.jsx("meshStandardMaterial", {
            color: "#e7ce8f",
            metalness: .7
          })]
        })]
      })]
    }), t.jsx(Le, {
      at: [1.08, .135, .97],
      length: 2.16,
      max: 18
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [0, i * 12 + .5, .4],
        children: ["硬币 ", e.mass, " g"]
      }), t.jsx(y, {
        at: [2.4, i * 12 + .2, -1.1],
        children: "恒速抽卡机构"
      }), t.jsx(de, {
        from: [1.2, i * 12 + .2, .5],
        to: [2.1, i * 12 + .2, .5],
        color: "#d9b16b"
      })]
    }), t.jsx(U, {
      at: [.1, .02, 2],
      label: "抽出卡片",
      onClick: o
    }), t.jsx(U, {
      at: [2.1, .02, 2],
      label: e.speed < 1 ? "切换快速抽卡" : "切换慢速抽卡",
      onClick: () => a("speed", e.speed < 1 ? 1.5 : .2)
    })]
  });
}
const Scene = j9;

export { Scene };
export default Scene;
