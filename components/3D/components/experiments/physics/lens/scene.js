// 3D 交互场景组件：探究凸透镜成像的规律 (lens)
import { Bt, Ca, Ce, Fi, Fr, I, Ka, Qe, Ww, Xw, Yw, ae, j, lr, q, t, y, ys, yu } from "../../../_shared/runtime.js";

function Lw(e, s, r, o) {
  if (!(e > 0 && s > 0)) throw new RangeError("Distances must be positive");
  return (o - r) / e - o / s;
}
function Uw(e, s) {
  const r = Math.min(e, s);
  return {
    sourceHeight: Math.min(.14, r * .04),
    aperture: Math.min(.55, r * .08)
  };
}
const xr = .06;
function rd({
  a: e,
  b: s,
  arrow: r = !1,
  dashed: o = !1
}) {
  const a = new I(...e),
    n = new I(...s),
    i = n.clone().sub(a).normalize(),
    l = new ys().setFromUnitVectors(new I(0, 1, 0), i);
  return t.jsxs(t.Fragment, {
    children: [!o && t.jsx(q, {
      points: [e, s],
      color: "#ffa526",
      transparent: !0,
      opacity: .09,
      lineWidth: 6,
      depthWrite: !1
    }), t.jsx(q, {
      points: [e, s],
      color: "#ffcf65",
      transparent: !0,
      opacity: o ? .5 : .95,
      lineWidth: 1.3,
      dashed: o,
      dashSize: .06,
      gapSize: .045,
      depthWrite: !1
    }), r && t.jsxs("mesh", {
      position: a.lerp(n, .58),
      quaternion: l,
      children: [t.jsx("coneGeometry", {
        args: [.027, .09, 12]
      }), t.jsx("meshBasicMaterial", {
        color: "#ffda73",
        toneMapped: !1
      })]
    })]
  });
}
function Zw({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = e.object * xr,
    n = e.screen * xr,
    i = Fi(e.object / 100, e.focal / 100),
    l = j.useMemo(() => Xw(e), [e.object, e.focal, e.screen]);
  j.useEffect(() => () => l.dispose(), [l]);
  const c = lr(f => r("object", Math.round(Ce.clamp(-f.x / xr, 5, 60))), o),
    d = lr(f => r("screen", Math.round(Ce.clamp(f.x / xr, 5, 60))), o),
    u = (f, x, p, g) => t.jsx(Fr, {
      position: x,
      center: !0,
      zIndexRange: [12, 0],
      children: t.jsx("button", {
        className: "optical-nudge",
        "aria-label": f,
        onClick: () => r(p, Ce.clamp(e[p] + g, 5, 60)),
        children: g < 0 ? "−" : "+"
      })
    }),
    {
      sourceHeight: h,
      aperture: m
    } = Uw(a, e.focal * xr);
  return t.jsxs("group", {
    children: [t.jsx(Ww, {}), t.jsx("group", {
      position: [-a, 0, 0],
      ...c,
      children: t.jsx(Yw, {})
    }), t.jsxs("group", {
      children: [t.jsx(yu, {
        top: Qe - .85
      }), t.jsx(Ca, {
        at: [0, Qe - .86, 0],
        radius: .095,
        height: .1
      }), [-.045, .045].map(f => t.jsxs("mesh", {
        position: [f, Qe, 0],
        rotation: [0, Math.PI / 2, 0],
        castShadow: !0,
        children: [t.jsx("torusGeometry", {
          args: [.83, .032, 24, 128]
        }), t.jsx("meshStandardMaterial", {
          color: "#e8bd6c",
          metalness: .92,
          roughness: .19
        })]
      }, f)), t.jsxs("mesh", {
        position: [0, Qe, 0],
        scale: [.145, .805, .805],
        children: [t.jsx("sphereGeometry", {
          args: [1, 80, 64]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#b2e4ff",
          transmission: .85,
          thickness: .3,
          ior: 1.5,
          roughness: .045,
          metalness: 0,
          clearcoat: 1,
          attenuationColor: "#58b4e8",
          attenuationDistance: 4
        })]
      }), t.jsxs("mesh", {
        position: [0, Qe, 0],
        scale: [.147, .807, .807],
        children: [t.jsx("sphereGeometry", {
          args: [1, 64, 48]
        }), t.jsx("shaderMaterial", {
          transparent: !0,
          depthWrite: !1,
          vertexShader: "varying vec3 n; varying vec3 eye; void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);eye=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",
          fragmentShader: "varying vec3 n;varying vec3 eye;void main(){float rim=pow(1.-abs(dot(normalize(n),normalize(eye))),2.5);gl_FragColor=vec4(.12,.62,1.,.09+rim*.43);}"
        })]
      }), t.jsx(q, {
        points: Array.from({
          length: 30
        }, (f, x) => {
          const p = -.75 + x / 29 * 1.8;
          return [-.11, Qe + Math.sin(p) * .65, Math.cos(p) * .65];
        }),
        color: "#d3f3ff",
        transparent: !0,
        opacity: .65,
        lineWidth: 2
      }), t.jsxs("mesh", {
        position: [-.065, Qe, 0],
        rotation: [0, Math.PI / 2, 0],
        children: [t.jsx("torusGeometry", {
          args: [.79, .008, 12, 128]
        }), t.jsx("meshBasicMaterial", {
          color: "#8ed9ff",
          transparent: !0,
          opacity: .8
        })]
      })]
    }), t.jsxs("group", {
      position: [n, 0, 0],
      ...d,
      children: [t.jsx(yu, {
        top: Qe - Ka / 2
      }), t.jsx(Bt, {
        position: [.029, Qe, 0],
        args: [.055, Ka + .06, Ka + .06],
        radius: .025,
        smoothness: 3,
        castShadow: !0,
        children: t.jsx("meshStandardMaterial", {
          color: "#cfced8",
          metalness: .15,
          roughness: .5
        })
      }), t.jsxs("mesh", {
        position: [0, Qe, 0],
        rotation: [0, -Math.PI / 2, 0],
        children: [t.jsx("planeGeometry", {
          args: [Ka, Ka]
        }), t.jsx("meshBasicMaterial", {
          map: l,
          side: ae
        })]
      })]
    }), u("蜡烛靠近透镜", [e.object < 10 ? -a - .24 : -a + .24, e.object < 10 ? 1.25 : .96, .35], "object", -1), u("蜡烛远离透镜", [-a - .24, .96, .35], "object", 1), u("光屏靠近透镜", [e.screen < 10 ? n + .24 : n - .24, e.screen < 10 ? 1.25 : .96, .35], "screen", -1), u("光屏远离透镜", [n + .24, .96, .35], "screen", 1), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-3.6, Qe, 0], [3.6, Qe, 0]],
        color: "#73849b",
        transparent: !0,
        opacity: .3,
        dashed: !0,
        dashSize: .035,
        gapSize: .075
      }), [-m, 0, m].map(f => {
        const x = Lw(e.object / 100, e.focal / 100, h / (xr * 100), f / (xr * 100)),
          p = n,
          g = f + p * x;
        return t.jsxs("group", {
          children: [t.jsx(rd, {
            a: [-a, Qe + h, 0],
            b: [0, Qe + f, 0],
            arrow: !0
          }), t.jsx(rd, {
            a: [0, Qe + f, 0],
            b: [p, Qe + g, 0],
            arrow: !0
          }), i.kind === "virtual" && i.imageDistance !== null && Math.abs(i.imageDistance * 100 * xr) < 4 && t.jsx(rd, {
            a: [0, Qe + f, 0],
            b: [i.imageDistance * 100 * xr, Qe + h * (i.magnification ?? 1), 0],
            dashed: !0
          }), i.kind === "real" && Math.abs(g) < Ka / 2 && t.jsxs("mesh", {
            position: [n - .002, Qe + g, 0],
            rotation: [0, -Math.PI / 2, 0],
            children: [t.jsx("circleGeometry", {
              args: [.012, 24]
            }), t.jsx("meshBasicMaterial", {
              color: "#ffe8a6",
              transparent: !0,
              opacity: .65
            })]
          })]
        }, f);
      }), [-1, 1].map(f => t.jsxs("group", {
        children: [t.jsx(q, {
          points: [[f * e.focal * xr, Qe - .055, 0], [f * e.focal * xr, Qe + .055, 0]],
          color: "#a1c6e4"
        }), t.jsx(y, {
          at: [f * e.focal * xr, Qe - .18, .02],
          tone: "blue",
          children: f < 0 ? "F" : "F′"
        })]
      }, f)), t.jsx(y, {
        at: [-a, Qe + .6, 0],
        children: "蜡烛 · 拖动调物距"
      }), t.jsxs(y, {
        at: [0, Qe + 1.05, 0],
        tone: "blue",
        children: ["凸透镜 · f = ", e.focal, " cm"]
      }), t.jsx(y, {
        at: [n, Qe + 1.15, 0],
        children: "光屏 · 拖动调焦"
      })]
    })]
  });
}
const Scene = Zw;

export { Scene };
export default Scene;
