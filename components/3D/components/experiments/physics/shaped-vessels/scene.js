// 3D 交互场景组件：同液同深时不同杯形的底部压强 (shaped-vessels)
import { $e, Be, Kt, Me, Re, U, ae, de, j, nd, o1, q, qo, r1, s1, t, vs, y } from "../../../_shared/runtime.js";
import { Q5, ii } from "./model.js";

function U9({
  x: e,
  state: s
}) {
  const r = s.baseRadius * Be,
    o = s.rimRadius * Be,
    a = s.waterRadius * Be,
    n = ii * Be,
    i = s.height * Be,
    l = vs + .035,
    c = j.useMemo(() => new nd([new Re(r, 0), new Re(o, n), new Re(o + .016, n), new Re(r + .016, 0), new Re(r, 0)], 72), [r, o, n]);
  return j.useEffect(() => () => c.dispose(), [c]), t.jsxs("group", {
    position: [e, 0, 0],
    children: [t.jsx(r1, {
      force: s.taredSupport,
      caption: "去皮支持力"
    }), t.jsxs("mesh", {
      position: [0, vs + .0175, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [r + .016, r + .016, .035, 64]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#aacdd6",
        transparent: !0,
        opacity: .24,
        roughness: .15
      })]
    }), t.jsx("mesh", {
      geometry: c,
      position: [0, l, 0],
      children: t.jsx("meshPhysicalMaterial", {
        color: "#b4dce0",
        transparent: !0,
        opacity: .12,
        side: ae,
        depthWrite: !1,
        roughness: .1
      })
    }), t.jsxs("mesh", {
      position: [0, l + i / 2, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [a, r, i, 72]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#3c9cb9",
        transparent: !0,
        opacity: .34,
        depthWrite: !1,
        roughness: .18
      })]
    }), t.jsxs("mesh", {
      position: [0, l + i, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("circleGeometry", {
        args: [a, 72]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#8fd6df",
        transparent: !0,
        opacity: .65,
        side: ae,
        roughness: .1
      })]
    }), [0, n].map((d, u) => t.jsxs("mesh", {
      position: [0, l + d, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [u ? o : r, .012, 8, 72]
      }), t.jsx("meshStandardMaterial", {
        color: "#b4d1d3",
        metalness: .6,
        roughness: .2
      })]
    }, u)), t.jsxs("mesh", {
      position: [0, l + .006, 0],
      rotation: [-Math.PI / 2, 0, 0],
      children: [t.jsx("circleGeometry", {
        args: [r * .94, 64]
      }), t.jsx("meshStandardMaterial", {
        color: "#cfb879",
        transparent: !0,
        opacity: .6,
        side: ae
      })]
    })]
  });
}
function B9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = Q5(e.area / 1e4, e.level / 100, e.density, e.flare / 100),
    n = vs + .035 + e.level / 100 * Be,
    i = s1(e.level, l => (l - qo - vs - .035) / Be * 100, l => r("level", Math.round($e(l, 10, 25))), o);
  return t.jsxs("group", {
    position: [.5, qo, 0],
    children: [t.jsx(Me, {
      width: 8.8,
      depth: 4
    }), a.map((l, c) => {
      const d = (c - 1) * 2.65;
      return t.jsxs("group", {
        children: [t.jsx(U9, {
          x: d,
          state: l
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsxs(y, {
            at: [d, 3.85, 0],
            children: [["上窄下宽", "直筒", "上宽下窄"][c], " · ", Kt(l.volume * 1e6, 0), " mL"]
          }), t.jsxs(y, {
            at: [d, .65, 1.16],
            children: ["底压 ", Kt(l.pressure / 1e3, 3), " kPa · 底力 ", Kt(l.bottomForce), " N"]
          }), Math.abs(l.wallForce) > 1e-7 && t.jsxs(t.Fragment, {
            children: [t.jsx(de, {
              from: [d + .98, 1.6, 0],
              to: [d + .98, 1.6 + (l.wallForce > 0 ? .5 : -.5), 0],
              color: "#d9b472"
            }), t.jsxs(y, {
              at: [d, 1.38, .8],
              children: ["侧壁对水 ", l.wallForce > 0 ? "向上" : "向下", " ", Kt(Math.abs(l.wallForce)), " N"]
            })]
          })]
        })]
      }, c);
    }), t.jsxs("group", {
      ...i,
      children: [t.jsxs("mesh", {
        position: [0, n, .6],
        children: [t.jsx("sphereGeometry", {
          args: [.075, 24, 16]
        }), t.jsx("meshStandardMaterial", {
          color: "#addde4",
          metalness: .25,
          roughness: .2
        })]
      }), t.jsx(q, {
        points: [[-3.7, n, .69], [3.7, n, .69]],
        color: "#8bdae1",
        dashed: !0,
        dashSize: .08,
        gapSize: .055
      })]
    }), t.jsx(o1, {
      x: -3.95,
      bottom: vs + .035,
      max: 30,
      z: .7
    }), s && t.jsx(y, {
      at: [0, n + .28, .7],
      children: "拖动蓝色手柄 · 三杯同液高"
    }), t.jsx(U, {
      at: [-1.8, .05, 1.7],
      label: "改变杯口收放",
      onClick: () => r("flare", e.flare >= 60 ? 20 : e.flare + 10)
    }), t.jsx(U, {
      at: [1.8, .05, 1.7],
      label: "恢复液高 20 cm",
      onClick: () => r("level", 20)
    })]
  });
}
const Scene = B9;

export { Scene };
export default Scene;
