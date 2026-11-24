// 3D 交互场景组件：活塞式抽水机 (piston-pump)
import { Af, Le, Me, R, U, ae, de, j, jn, k, oe, pg, t, y } from "../../../_shared/runtime.js";
import { gg } from "./model.js";

const td = 10;
function pw(e, s) {
  const r = e * td / 2,
    o = 2.025,
    a = 2.36;
  return {
    scale: td,
    radius: r,
    wallThickness: .025,
    cylinderBottom: 2,
    cylinderTop: 4.15,
    reducerBottom: 1.82,
    footY: o,
    pistonRestY: a,
    pistonMaxY: a + s * td,
    outletLipY: 4,
    shaftZ: -r * .72,
    rodLength: 2,
    intakeY: .25,
    intakeRadius: .075,
    tankInnerWidth: 2,
    tankWall: .025,
    tankFloor: .025,
    tankHeight: 1.8,
    valve: pg(r)
  };
}
function gw({
  radius: e,
  bore: s,
  fromY: r,
  toY: o
}) {
  const a = o - r;
  return t.jsxs("group", {
    position: [-1.4, (r + o) / 2, 0],
    children: [t.jsxs("mesh", {
      children: [t.jsx("cylinderGeometry", {
        args: [e, e, a, 32, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#b1d9db",
        transparent: !0,
        opacity: .18,
        roughness: .13,
        side: ae,
        depthWrite: !1
      })]
    }), t.jsxs("mesh", {
      children: [t.jsx("cylinderGeometry", {
        args: [s, s, a, 32]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#429fc0",
        transparent: !0,
        opacity: .3,
        depthWrite: !1,
        roughness: .15
      })]
    })]
  });
}
function Ff({
  body: e,
  at: s,
  width: r
}) {
  return t.jsxs("group", {
    position: s,
    ref: e,
    children: [t.jsxs("mesh", {
      position: [0, .5, 0],
      children: [t.jsx("boxGeometry", {
        args: [r, 1, r]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#3a9fb6",
        transparent: !0,
        opacity: .35,
        depthWrite: !1,
        roughness: .14
      })]
    }), t.jsxs("mesh", {
      position: [0, 1, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("planeGeometry", {
        args: [r, r]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#8ed4db",
        transparent: !0,
        opacity: .42,
        depthWrite: !1,
        side: ae,
        roughness: .15
      })]
    })]
  });
}
function jw({
  startX: e,
  endX: s,
  y: r,
  flow: o
}) {
  const a = s - e,
    n = (e + s) / 2;
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [n, r - .0125, 0],
      size: [a, .025, .24],
      color: "#947c51"
    }), [-1, 1].map(i => t.jsx(R, {
      at: [n, r + .06, i * .11],
      size: [a, .12, .02],
      color: "#a48d62"
    }, i)), t.jsx("group", {
      ref: o,
      children: t.jsxs("mesh", {
        position: [n, r + .008, 0],
        children: [t.jsx("boxGeometry", {
          args: [a, .016, .2]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#91e3e4",
          transparent: !0,
          opacity: .55,
          depthWrite: !1,
          roughness: .15
        })]
      })
    })]
  });
}
function bw({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const n = j.useRef(null),
    i = j.useRef(null),
    l = j.useRef(null),
    c = j.useRef(null),
    d = j.useRef(null),
    u = j.useRef(null),
    h = j.useRef(null),
    m = j.useRef(null),
    f = j.useRef(null),
    x = pw(e.diameter / 100, e.stroke / 100),
    p = x.radius,
    g = -1.4 + Math.sqrt(p * p - .1 * .1),
    b = 1.5,
    v = Math.asin(.12 / (p + x.wallThickness)),
    M = Math.PI / 2 + v;
  return oe(() => {
    const S = gg(e.diameter / 100, e.stroke / 100, e.cycles, e.period, s.current);
    if (n.current && (n.current.position.y = x.pistonRestY + S.lift * x.scale), i.current && (i.current.rotation.z = S.inletOpen ? x.valve.openAngle : 0), l.current && (l.current.rotation.z = S.pistonOpen ? x.valve.openAngle : 0), c.current && (c.current.scale.y = S.sourceLevel * x.scale), d.current && (d.current.scale.y = Math.max(.001, S.receiverLevel * x.scale), d.current.visible = S.volume > 0), h.current && (h.current.visible = S.outflow > 1e-10), u.current) {
      u.current.visible = S.outflow > 1e-10;
      const P = x.tankFloor + S.receiverLevel * x.scale;
      u.current.position.y = (x.outletLipY + P) / 2, u.current.scale.y = x.outletLipY - P;
    }
    m.current && (m.current.visible = r && S.inletOpen), f.current && (f.current.visible = r && S.pistonOpen);
  }), t.jsxs("group", {
    position: [.35, .75, 0],
    children: [t.jsx(Me, {
      width: 6.7,
      depth: 3.6
    }), t.jsx(jn, {
      at: [-1.4, x.tankFloor, 0],
      width: x.tankInnerWidth + x.tankWall,
      height: x.tankHeight,
      depth: x.tankInnerWidth + x.tankWall,
      level: 0
    }), t.jsx(Ff, {
      body: c,
      at: [-1.4, x.tankFloor, 0],
      width: x.tankInnerWidth
    }), t.jsx(jn, {
      at: [b, x.tankFloor, 0],
      width: x.tankInnerWidth + x.tankWall,
      height: x.tankHeight,
      depth: x.tankInnerWidth + x.tankWall,
      level: 0
    }), t.jsx(Ff, {
      body: d,
      at: [b, x.tankFloor, 0],
      width: x.tankInnerWidth
    }), [-1.4, b].map(S => t.jsxs("mesh", {
      position: [S, x.tankFloor / 2, 0],
      children: [t.jsx("boxGeometry", {
        args: [x.tankInnerWidth + 2 * x.tankWall, x.tankFloor, x.tankInnerWidth + 2 * x.tankWall]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#bce9ed",
        transparent: !0,
        opacity: .15,
        roughness: .12,
        depthWrite: !1
      })]
    }, S)), t.jsx(gw, {
      radius: x.intakeRadius + .02,
      bore: x.intakeRadius,
      fromY: x.intakeY,
      toY: x.reducerBottom
    }), t.jsxs("group", {
      position: [-1.4, (x.reducerBottom + x.cylinderBottom) / 2, 0],
      children: [t.jsxs("mesh", {
        children: [t.jsx("cylinderGeometry", {
          args: [p + x.wallThickness, x.intakeRadius + .02, x.cylinderBottom - x.reducerBottom, 48, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b1d9db",
          transparent: !0,
          opacity: .22,
          roughness: .13,
          side: ae,
          depthWrite: !1
        })]
      }), t.jsxs("mesh", {
        children: [t.jsx("cylinderGeometry", {
          args: [p, x.intakeRadius, x.cylinderBottom - x.reducerBottom, 48]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#429fc0",
          transparent: !0,
          opacity: .22,
          depthWrite: !1,
          roughness: .15
        })]
      })]
    }), [p, p + x.wallThickness].map((S, P) => t.jsxs("group", {
      children: [t.jsxs("mesh", {
        position: [-1.4, (x.cylinderBottom + x.outletLipY) / 2, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [S, S, x.outletLipY - x.cylinderBottom, 56, 1, !0]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b2e4e2",
          transparent: !0,
          opacity: P ? .09 : .025,
          roughness: .09,
          side: ae,
          depthWrite: !1
        })]
      }), t.jsxs("mesh", {
        position: [-1.4, (x.outletLipY + x.cylinderTop) / 2, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [S, S, x.cylinderTop - x.outletLipY, 56, 1, !0, M, 2 * Math.PI - 2 * v]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b2e4e2",
          transparent: !0,
          opacity: P ? .09 : .025,
          roughness: .09,
          side: ae,
          depthWrite: !1
        })]
      })]
    }, P)), t.jsxs("mesh", {
      position: [-1.4, (x.cylinderBottom + x.outletLipY) / 2, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [p, p, x.outletLipY - x.cylinderBottom, 48]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#44abc6",
        transparent: !0,
        opacity: .18,
        roughness: .12,
        depthWrite: !1
      })]
    }), [x.cylinderBottom, x.cylinderTop].map(S => t.jsxs("group", {
      children: [t.jsxs("mesh", {
        position: [-1.4, S, 0],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("torusGeometry", {
          args: [p + x.wallThickness, .035, 12, 56]
        }), t.jsx("meshStandardMaterial", {
          color: "#937542",
          metalness: .85,
          roughness: .25
        })]
      }), t.jsx(k, {
        from: [-1.4, S, -p - .025],
        to: [.05, S, -.7],
        radius: .035
      })]
    }, S)), t.jsx(R, {
      at: [.05, .08, -.7],
      size: [.55, .16, .6]
    }), t.jsx(k, {
      from: [.05, .16, -.7],
      to: [.05, 4.35, -.7],
      radius: .045
    }), t.jsx("group", {
      position: [-1.4, x.footY, 0],
      children: t.jsx(Af, {
        radius: p,
        flap: i
      })
    }), t.jsxs("group", {
      ref: n,
      position: [-1.4, x.pistonRestY, 0],
      children: [t.jsx(Af, {
        radius: p,
        flap: l
      }), t.jsx(k, {
        from: [0, 0, x.shaftZ],
        to: [0, x.rodLength, x.shaftZ],
        radius: .025
      }), t.jsxs("group", {
        onClick: S => {
          S.stopPropagation(), o();
        },
        children: [t.jsx(k, {
          from: [-.35, x.rodLength, x.shaftZ],
          to: [.35, x.rodLength, x.shaftZ],
          radius: .075,
          color: "#584b3c"
        }), t.jsx(R, {
          at: [0, x.rodLength, x.shaftZ],
          size: [.14, .14, .14],
          color: "#aba28a"
        })]
      }), r && t.jsx(de, {
        from: [-p - .04, 0, .35],
        to: [-.7, 0, .35],
        color: "#b44839"
      }), t.jsx("group", {
        ref: f,
        children: t.jsx(de, {
          from: [p * .7, -.25, p + .12],
          to: [p * .7, .35, p + .12],
          color: "#7dd5e2"
        })
      })]
    }), t.jsx(jw, {
      startX: g,
      endX: b,
      y: x.outletLipY,
      flow: h
    }), t.jsxs("mesh", {
      position: [b, x.outletLipY / 2, 0],
      ref: u,
      children: [t.jsx("cylinderGeometry", {
        args: [.035, .052, 1, 16]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#91e3e4",
        transparent: !0,
        opacity: .5,
        depthWrite: !1,
        roughness: .15
      })]
    }), t.jsx(Le, {
      at: [-2.2, x.pistonRestY + .6, .35],
      length: 1.2,
      max: 12,
      vertical: !0
    }), t.jsx(Le, {
      at: [2.58, x.tankFloor + .9, .45],
      length: 1.8,
      max: 18,
      vertical: !0
    }), t.jsxs("group", {
      ref: m,
      children: [t.jsx(de, {
        from: [-1.4, .75, .16],
        to: [-1.4, 1.6, .16],
        color: "#7dd5e2"
      }), t.jsx(de, {
        from: [-.4, x.outletLipY + .25, 0],
        to: [.8, x.outletLipY + .25, 0],
        color: "#7dd5e2"
      })]
    }), r && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [-1.4, 4.48, .25],
        children: ["透明泵筒 · 内径 ", e.diameter, " cm"]
      }), t.jsx(y, {
        at: [-1.45, 1.95, .55],
        children: "底阀 · 只向上开启"
      }), t.jsx(y, {
        at: [1.5, 2.1, .25],
        children: "接水槽 · 初始为空"
      }), t.jsx(y, {
        at: [-1.5, .2, 1.2],
        children: "储水槽 · 初始 6 L"
      })]
    }), t.jsx(U, {
      at: [-.4, .12, 1.45],
      label: "提压手柄",
      onClick: o
    }), t.jsx(U, {
      at: [1.5, .12, 1.45],
      label: `循环次数 ${e.cycles} · 点击切换`,
      onClick: () => a("cycles", e.cycles >= 3 ? 1 : e.cycles + 1)
    })]
  });
}
const Scene = bw;

export { Scene };
export default Scene;
