// 3D 交互场景组件：滚摆 (maxwell-wheel)
import { A3, Hi, I, Le, Me, R, U, U5, Xe, de, f9, j, k, k3, oe, q, re, t, y } from "../../../_shared/runtime.js";

function x9({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const c = e.axle / 1e3,
    d = e.radius / 100,
    u = j.useRef(null),
    h = j.useRef(null),
    m = j.useRef(null),
    f = j.useRef(null),
    x = j.useRef(null),
    p = j.useMemo(() => new I(0, 1, 0), []),
    g = j.useMemo(() => new I(), []),
    b = j.useMemo(() => [0, 1].map(() => {
      const M = new Xe();
      return M.setAttribute("position", new re(new Float32Array(1024 * 3), 3)), M.setDrawRange(0, 0), M;
    }), []),
    v = j.useMemo(() => b.map(M => new k3(M, new A3({
      color: "#e0cfaf"
    }))), [b]);
  return j.useEffect(() => () => {
    b.forEach(M => M.dispose()), v.forEach(M => M.material.dispose());
  }, [b, v]), oe(() => {
    const M = U5(e.mass / 1e3, d, c, e.drop / 100, s.current),
      S = .68 - M.descent;
    u.current && (u.current.position.y = S), h.current && (h.current.rotation.z = M.angle), m.current && (m.current.visible = s.current === 0 || M.ended), [f, x].forEach((P, A) => {
      if (!P.current) return;
      const T = (A === 0 ? -1 : 1) * .105,
        F = M.tangentRise,
        _ = M.tangentX;
      g.set(-_, .82 - S - F, 0), P.current.position.set(_ / 2, (.82 + S + F) / 2, T), P.current.scale.y = g.length(), P.current.quaternion.setFromUnitVectors(p, g.normalize());
    }), v.forEach((P, A) => {
      P.visible = M.woundLength > 1e-6;
      const T = A === 0 ? -1 : 1,
        F = M.woundLength / c,
        _ = Math.max(1, Math.min(1023, Math.ceil(F * 8))),
        z = b[A].getAttribute("position"),
        L = Math.atan2(M.tangentRise, M.tangentX);
      for (let $ = 0; $ <= _; $++) {
        const H = F * $ / _,
          X = L + (M.rising ? -1 : 1) * H;
        z.setXYZ($, c * Math.cos(X), c * Math.sin(X), T * (.105 - H / (2 * Math.PI) * 7e-4));
      }
      z.needsUpdate = !0, b[A].setDrawRange(0, _ + 1), b[A].computeBoundingSphere();
    });
  }), t.jsxs("group", {
    position: [.35, .75, 0],
    children: [t.jsx(Me, {
      width: 5.6,
      depth: 3.3
    }), t.jsxs("group", {
      scale: 5,
      children: [[-.23, .23].map(M => t.jsxs("group", {
        children: [t.jsx(R, {
          at: [-.19, .014, M],
          size: [.16, .028, .12],
          color: "#344e56"
        }), t.jsx(k, {
          from: [-.19, .028, M],
          to: [-.19, .82 + .055, M],
          radius: .008
        }), t.jsx(k, {
          from: [-.19, .82, M],
          to: [0, .82, M],
          radius: .006
        })]
      }, M)), t.jsx(k, {
        from: [0, .82, -.23],
        to: [0, .82, .23],
        radius: .007
      }), [-.13, .13].map(M => t.jsxs("group", {
        children: [[-1, 1].map(S => t.jsx(k, {
          from: [S * (c + .004), .15, M],
          to: [S * (c + .004), .72, M],
          radius: .004,
          color: "#7b8c8f"
        }, S)), [.145, .725].map(S => t.jsxs("group", {
          children: [t.jsx(k, {
            from: [-.19, S, M < 0 ? -.23 : .23],
            to: [0, S, M],
            radius: .004
          }), t.jsx(k, {
            from: [-c - .009, S, M],
            to: [c + .009, S, M],
            radius: .004
          })]
        }, S))]
      }, M)), [-.105, .105].map(M => t.jsxs("mesh", {
        position: [0, .82, M],
        children: [t.jsx("torusGeometry", {
          args: [.01, .0025, 10, 24]
        }), t.jsx("meshStandardMaterial", {
          color: "#b8c5c5",
          metalness: .8
        })]
      }, M)), [f, x].map((M, S) => t.jsxs("mesh", {
        ref: M,
        children: [t.jsx("cylinderGeometry", {
          args: [.0012, .0012, 1, 8]
        }), t.jsx("meshStandardMaterial", {
          color: "#d8c7a5",
          roughness: .9
        })]
      }, S)), t.jsxs("group", {
        ref: u,
        position: [0, .68, 0],
        onClick: Hi(o),
        children: [t.jsx(f9, {
          radius: d,
          axle: c,
          rotor: h
        }), v.map((M, S) => t.jsx("primitive", {
          object: M
        }, S)), r && t.jsxs("group", {
          scale: 1 / 5,
          children: [t.jsxs(y, {
            at: [.85, 0, .65],
            children: ["绕线轴半径 ", e.axle, " mm"]
          }), t.jsx(de, {
            from: [-.6, 0, .1],
            to: [-.95, 0, .1],
            color: "#dcaa68"
          })]
        })]
      }), t.jsxs("group", {
        ref: m,
        children: [t.jsx(k, {
          from: [-.19, .68, -.23],
          to: [-.19, .68, .17],
          radius: .004
        }), t.jsx(k, {
          from: [-.19, .68, .17],
          to: [0, .68, .17],
          radius: .004,
          color: "#ac6653"
        }), t.jsx(k, {
          from: [0, .68, .17],
          to: [0, .68, .12],
          radius: .004,
          color: "#ac6653"
        })]
      })]
    }), t.jsx(Le, {
      at: [-.65, (.68 - .25) * 5, .82],
      length: 2.5,
      max: 50,
      vertical: !0,
      reverse: !0
    }), t.jsx(k, {
      from: [-.65, .03, .78],
      to: [-.65, .68 * 5, .78],
      radius: .025
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [.7, .68 * 5 + .45, 0],
        children: "双绳滚摆 · 点击释放"
      }), t.jsx(y, {
        at: [1.35, .5, -.65],
        children: "无摩擦竖直导向"
      }), t.jsx(q, {
        points: [[-.8, (.68 - e.drop / 100) * 5, .85], [.85, (.68 - e.drop / 100) * 5, .85]],
        color: "#d4b36f",
        dashed: !0,
        dashSize: .08,
        gapSize: .05
      }), t.jsxs(y, {
        at: [1, (.68 - e.drop / 100) * 5, .5],
        children: ["放绳下限 ", e.drop, " cm"]
      })]
    }), t.jsx(U, {
      at: [-1, .1, 1.2],
      label: "释放滚摆",
      onClick: o
    }), t.jsx(U, {
      at: [1.1, .1, 1.2],
      label: "增加下降行程",
      onClick: () => a("drop", e.drop >= 45 ? 20 : e.drop + 5)
    })]
  });
}
const Scene = x9;

export { Scene };
export default Scene;
