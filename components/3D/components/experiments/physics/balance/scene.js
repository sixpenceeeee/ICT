// 3D 交互场景组件：用托盘天平测量物体的质量 (balance)
import { $f, I, Me, Ms, R, Tt, U, Ve, j, k, oe, t, ws, y } from "../../../_shared/runtime.js";
import { Cu } from "./model.js";

function Uf(e) {
  return Tt.riderStart + e / 5 * Tt.riderSpan;
}
function rS(e) {
  return Math.round(Math.max(0, Math.min(5, (e - Tt.riderStart) / Tt.riderSpan * 5)) * 10) / 10;
}
function Bf(e, s) {
  return [e * Tt.arm * Math.cos(s), Tt.pivotY + e * Tt.arm * Math.sin(s), 0];
}
function iS({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Cu(e.mass / 1e3, e.weights / 1e3, e.rider / 1e3),
    n = j.useRef(null),
    i = j.useRef(null),
    l = j.useRef(null),
    c = j.useRef(null),
    d = j.useRef(!1),
    u = j.useRef(0),
    h = j.useRef(new I()),
    m = j.useRef(new Ms(new I(0, 0, 1), -.34));
  oe((g, b) => {
    if (!n.current || !i.current || !l.current || !c.current) return;
    n.current.rotation.z += (a.tilt - n.current.rotation.z) * (1 - Math.exp(-b * 8));
    const v = n.current.rotation.z;
    i.current.rotation.z = v;
    const M = Bf(-1, v),
      S = Bf(1, v);
    l.current.position.set(M[0], M[1], 0), c.current.position.set(S[0], S[1], 0);
  });
  const f = g => !n.current || !g.ray.intersectPlane(m.current, h.current) ? null : (n.current.updateWorldMatrix(!0, !1), n.current.worldToLocal(h.current).x),
    x = g => {
      d.current && (g.stopPropagation(), d.current = !1, g.target.releasePointerCapture?.(g.pointerId), o(!1));
    },
    p = {
      onPointerDown: g => {
        g.stopPropagation();
        const b = f(g);
        b !== null && (u.current = b - Uf(e.rider), d.current = !0, g.target.setPointerCapture?.(g.pointerId), o(!0));
      },
      onPointerMove: g => {
        if (!d.current) return;
        g.stopPropagation();
        const b = f(g);
        b !== null && r("rider", rS(b - u.current));
      },
      onPointerUp: x,
      onPointerCancel: x
    };
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 5.5,
      depth: 2.7
    }), t.jsx(R, {
      at: [0, .16, 0],
      size: [1.5, .3, .92],
      color: "#214e4a"
    }), [-.55, .55].map(g => t.jsxs("mesh", {
      position: [g, .035, .26],
      children: [t.jsx("cylinderGeometry", {
        args: [.095, .105, .08, 24]
      }), t.jsx("meshStandardMaterial", {
        color: "#151c1c",
        roughness: .8
      })]
    }, g)), t.jsx(R, {
      at: [0, .86, -.13],
      size: [.28, 1.2, .26],
      color: "#33645b"
    }), [Tt.pivotY, Tt.lowerPivotY].map(g => t.jsxs("mesh", {
      position: [0, g, .13],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.1, .1, .28, 40]
      }), t.jsx("meshStandardMaterial", {
        color: "#c3a572",
        metalness: .82,
        roughness: .24
      })]
    }, g)), t.jsx("group", {
      ref: i,
      position: [0, Tt.lowerPivotY, 0],
      children: t.jsx(R, {
        size: [2 * Tt.arm, .06, .1],
        color: "#78948b"
      })
    }), t.jsxs("group", {
      ref: n,
      position: [0, Tt.pivotY, 0],
      children: [t.jsx(R, {
        size: [2 * Tt.arm + .1, .12, .17],
        color: "#bcc5c4"
      }), t.jsx(R, {
        at: [0, -.22, .22],
        size: [Tt.riderSpan + .08, .3, .075],
        color: "#b6b9ac"
      }), t.jsx("group", {
        position: [0, -.22, .261],
        children: t.jsx($f, {})
      }), t.jsx(k, {
        from: [-1.2, -.03, .2],
        to: [1.2, -.03, .2],
        radius: .022,
        color: "#bdc6c4"
      }), t.jsxs("group", {
        ...p,
        position: [Uf(e.rider), -.025, .31],
        children: [t.jsx(R, {
          size: [.09, .2, .13],
          color: "#c5a264"
        }), t.jsx(Ve, {
          position: [0, -.13, .085],
          size: [.012, .16, .012],
          color: "#982f22"
        }), t.jsxs("mesh", {
          visible: !1,
          children: [t.jsx("boxGeometry", {
            args: [.2, .4, .25]
          }), t.jsx("meshBasicMaterial", {})]
        })]
      }), t.jsx(k, {
        from: [0, .035, .34],
        to: [0, .84, .34],
        radius: .012,
        color: "#a62f2b"
      }), [-1, 1].map(g => t.jsxs("group", {
        children: [t.jsx(k, {
          from: [g * 1.28, 0, -.11],
          to: [g * 1.58, 0, -.11],
          radius: .024
        }), t.jsxs("mesh", {
          position: [g * 1.49, 0, -.11],
          rotation: [0, 0, Math.PI / 2],
          children: [t.jsx("cylinderGeometry", {
            args: [.07, .07, .13, 32]
          }), t.jsx("meshStandardMaterial", {
            color: "#c0a16a",
            metalness: .84,
            roughness: .23
          })]
        })]
      }, g))]
    }), [-1, 1].map(g => t.jsxs("group", {
      ref: g < 0 ? l : c,
      position: [g * Tt.arm, Tt.pivotY, 0],
      children: [t.jsx(k, {
        from: [0, Tt.lowerPivotY - Tt.pivotY, 0],
        to: [0, .25, 0],
        radius: .034,
        color: "#abb8b5"
      }), [0, Tt.lowerPivotY - Tt.pivotY].map(b => t.jsxs("mesh", {
        position: [0, b, .07],
        children: [t.jsx("sphereGeometry", {
          args: [.05, 16, 12]
        }), t.jsx("meshStandardMaterial", {
          color: "#bca06b",
          metalness: .8,
          roughness: .25
        })]
      }, b)), t.jsxs("mesh", {
        position: [0, .27, 0],
        castShadow: !0,
        receiveShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.63, .54, .075, 64]
        }), t.jsx("meshStandardMaterial", {
          color: "#b8c3bf",
          metalness: .86,
          roughness: .29
        })]
      }), t.jsxs("mesh", {
        position: [0, .31, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("torusGeometry", {
          args: [.61, .018, 10, 64]
        }), t.jsx("meshStandardMaterial", {
          color: "#d1d5c9",
          metalness: .82,
          roughness: .23
        })]
      }), g < 0 ? t.jsx("group", {
        onClick: b => {
          b.stopPropagation(), r("mass", e.mass >= 300 ? 50 : e.mass + 1);
        },
        children: t.jsx(R, {
          at: [0, .54, 0],
          size: [.48, .44, .48],
          color: "#607c86"
        })
      }) : Array.from({
        length: Math.ceil(e.weights / 50)
      }, (b, v) => t.jsx(ws, {
        at: [(v % 3 - 1) * .32, .31, Math.floor(v / 3) * .33 - .15],
        grams: Math.min(50, e.weights - v * 50),
        scale: .68
      }, v))]
    }, g)), t.jsx(k, {
      from: [0, 1.45, -.16],
      to: [0, 2.3, -.16],
      radius: .025
    }), t.jsx(R, {
      at: [0, 2.29, .14],
      size: [.68, .32, .045],
      color: "#597066"
    }), t.jsx("group", {
      position: [0, 2.29, .166],
      children: t.jsx($f, {
        dial: !0
      })
    }), t.jsx(U, {
      at: [1.8, .55, 1],
      label: "砝码 +5 g",
      onClick: () => r("weights", Math.min(300, e.weights + 5))
    }), t.jsx(U, {
      at: [1.8, .12, 1],
      label: "砝码 −5 g",
      onClick: () => r("weights", Math.max(0, e.weights - 5))
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.4, 2.6, 0],
        children: ["物体 ", e.mass, " g"]
      }), t.jsxs(y, {
        at: [1.4, 2.6, 0],
        children: ["砝码 ", e.weights, " g"]
      }), t.jsxs(y, {
        at: [0, .48, .7],
        children: ["游码 ", e.rider.toFixed(1), " g · 红线读数"]
      })]
    })]
  });
}
const Scene = iS;

export { Scene };
export default Scene;
