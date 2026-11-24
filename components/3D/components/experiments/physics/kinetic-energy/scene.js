// 3D 交互场景组件：研究物体的动能跟哪些因素有关 (kinetic-energy)
import { Le, Me, R, U, Ve, de, j, k, oe, q, t, ws, y } from "../../../_shared/runtime.js";
import { Pc } from "./model.js";

function Qw({
  mass: e,
  speed: s,
  time: r
}) {
  const o = j.useRef([]);
  return oe(() => {
    const a = Pc(e / 1e3, s, r.current),
      n = -a.cartTravel * 4 / .12;
    for (const i of o.current) i && (i.rotation.z = n);
  }), t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [0, .21, 0],
      size: [.6, .16, .56],
      color: "#3e7684"
    }), [-1, 1].flatMap((a, n) => [-1, 1].map((i, l) => t.jsxs("group", {
      ref: c => {
        o.current[n * 2 + l] = c;
      },
      position: [a * .2, .12, i * .29],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.12, .12, .06, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#292d30",
          roughness: .7
        })]
      }), t.jsxs("mesh", {
        position: [0, 0, i * .033],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.04, .04, .015, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#a2abad",
          metalness: .8,
          roughness: .28
        })]
      }), t.jsx(k, {
        from: [-.085, 0, i * .035],
        to: [.085, 0, i * .035],
        radius: .009
      }), t.jsx(k, {
        from: [0, -.085, i * .035],
        to: [0, .085, i * .035],
        radius: .009
      })]
    }, `${a}:${i}`))), t.jsx(k, {
      from: [-.2, .12, -.34],
      to: [-.2, .12, .34],
      radius: .025
    }), t.jsx(k, {
      from: [.2, .12, -.34],
      to: [.2, .12, .34],
      radius: .025
    }), e > 100 && t.jsx(ws, {
      grams: e - 100,
      scale: .6,
      at: [0, .278, 0]
    })]
  });
}
function eS({
  p: e,
  time: s,
  guides: r,
  release: o
}) {
  const a = j.useRef(null),
    n = j.useRef(null);
  return oe(() => {
    const i = Pc(e.mass / 1e3, e.speed, s.current);
    a.current && (a.current.position.x = -2.15 + i.cartTravel * 4), n.current && (n.current.position.x = .05 + i.travel * 4);
  }), t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.4,
      depth: 2.6
    }), t.jsx(Ve, {
      position: [0, .12, 0],
      size: [6, .24, 1.3],
      color: "#b79a6f"
    }), [-1, 1].map(i => t.jsx(k, {
      from: [-2.9, .27, i * .47],
      to: [2.9, .27, i * .47],
      radius: .028,
      color: "#b7c1c5"
    }, i)), t.jsx("group", {
      ref: a,
      position: [-2.15, .24, 0],
      onClick: i => {
        i.stopPropagation(), o();
      },
      children: t.jsx(Qw, {
        mass: e.mass,
        speed: e.speed,
        time: s
      })
    }), t.jsxs("group", {
      ref: n,
      position: [.05, .24, 0],
      children: [t.jsx(Ve, {
        position: [.0125, .24, 0],
        size: [.575, .48, .7],
        color: "#b68a56"
      }), t.jsx(Ve, {
        position: [-.2875, .24, 0],
        size: [.025, .4, .64],
        color: "#30393d"
      }), t.jsx(k, {
        from: [0, .055, .35],
        to: [0, .055, .84],
        radius: .009,
        color: "#c7ad70"
      }), t.jsxs("mesh", {
        position: [0, .055, .84],
        rotation: [0, 0, Math.PI],
        children: [t.jsx("coneGeometry", {
          args: [.023, .06, 3]
        }), t.jsx("meshStandardMaterial", {
          color: "#d7b66a",
          metalness: .65,
          roughness: .3
        })]
      }), r && t.jsx(y, {
        at: [0, .8, 0],
        children: "目标木块 250 g"
      })]
    }), t.jsx(Le, {
      at: [1.05, .13, .8],
      length: 2,
      max: 50,
      unit: "cm"
    }), t.jsx(R, {
      at: [2.85, .42, 0],
      size: [.15, .35, 1.1],
      color: "#35434d"
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.9, 1.15, 0],
        children: ["小车 100 g + 配重 ", e.mass - 100, " g · v₀ = ", e.speed.toFixed(1), " m/s"]
      }), t.jsxs(y, {
        at: [1.8, 1.25, 0],
        children: ["预测推移 ", (Pc(e.mass / 1e3, e.speed).distance * 100).toFixed(2), " cm"]
      }), t.jsx(de, {
        from: [-2.15, .85, 0],
        to: [-1.3, .85, 0]
      })]
    }), t.jsx(U, {
      at: [-2, .1, 1],
      label: "释放小车",
      onClick: o
    }), t.jsx(q, {
      points: [[-.25, .25, -.65], [-.25, .25, .65]],
      color: "#f3d592",
      lineWidth: 2
    })]
  });
}
const Scene = eS;

export { Scene };
export default Scene;
