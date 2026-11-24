// 3D 交互场景组件：观察红细胞的吸水和失水 (bio-red-cell)
import { $t, B, Ce, Fp, Jo, Ke, Ko, Lt, Ra, S3, Ye, ae, de, j, me, oe, ps, re, t, y } from "../../../_shared/runtime.js";

function I1(e, s = [0, 0, 0], r = 0) {
  const o = e === "lysed",
    a = Ye(120, 64, (u, h) => {
      const m = o ? .49 + u * (Ke - .54) + .053 * Math.sin(h * Math.PI * 9) : u * Ke,
        f = h * Math.PI,
        x = Math.sin(f),
        p = Math.cos(f),
        g = .021 * Math.cos(m * 3 + r) + .015 * Math.sin(m * 5 - r);
      let b = x * (1 + g),
        v = p * (.055 + .47 * x * x);
      if (e === "crenated") {
        const M = .155 * Math.pow(Math.max(0, .55 + .45 * Math.cos(m * 20 + .72 * Math.sin(m * 6))), 4);
        b = x * (.73 + M * x * x + g), v = p * (.225 + .08 * x + .068 * Math.cos(m * 9) * x * x);
      }
      return e === "swollen" && (b = x * (1.032 + g), v = p * (.65 + .05 * Math.sin(m * 4) * x)), o && (b *= .96 + .1 * Math.sin(m * 4) + .03 * Math.cos(h * 18), v *= .38), [s[0] + b * Math.cos(m), s[1] + b * Math.sin(m), s[2] + v];
    }, !0),
    n = a.getAttribute("position"),
    i = [],
    l = new B(e === "crenated" ? "#ba504d" : "#c15a57"),
    c = new B("#782a34"),
    d = new B();
  for (let u = 0; u < n.count; u++) {
    const h = n.getX(u) - s[0],
      m = n.getY(u) - s[1],
      f = n.getZ(u) - s[2],
      x = Math.hypot(h, m);
    d.copy(l).lerp(c, e === "disc" ? .55 * (1 - Math.min(1, x / .66)) : .23), d.multiplyScalar(.94 + .074 * Math.sin(h * 8 + m * 11 + r) + .048 * Math.cos(m * 9 - f * 8)), i.push(d.r, d.g, d.b);
  }
  return a.setAttribute("color", new re(i, 3)), a;
}
function cv({
  p: e,
  guides: s,
  change: r
}) {
  const o = Fp(e.tonicity, e.exposure),
    a = j.useRef(null),
    n = j.useRef([0, 0, 0]),
    i = j.useMemo(() => {
      const m = new Uint8Array(16384);
      for (let g = 0; g < 64; g++) for (let b = 0; b < 64; b++) {
        const v = (b / 63 - .5) * 2,
          M = (g / 63 - .5) * 2,
          S = Math.hypot(v, M),
          P = Math.max(0, 1 - S) ** 1.55 * (.87 + .13 * Math.cos(v * 9 + M * 5));
        m.set([255, 255, 255, Math.round(P * 255)], (g * 64 + b) * 4);
      }
      const f = new Jo(m, 64, 64);
      f.minFilter = f.magFilter = $t, f.needsUpdate = !0;
      const x = new S3({
          map: f,
          color: "#bb4857",
          opacity: 0,
          depthWrite: !1
        }),
        p = new ps({
          vertexColors: !0,
          side: ae,
          roughness: .36,
          ior: 1.39,
          specularIntensity: .42,
          clearcoat: .16,
          clearcoatRoughness: .42,
          envMapIntensity: .6,
          transparent: !0,
          forceSinglePass: !0
        });
      return {
        stain: f,
        plume: x,
        membrane: p
      };
    }, []);
  j.useEffect(() => () => {
    i.stain.dispose(), i.plume.dispose(), i.membrane.dispose();
  }, [i]);
  const l = Lt(() => {
      const h = I1("disc"),
        m = ["crenated", "swollen", "lysed"].map(f => I1(f));
      for (const f of ["position", "normal", "color"]) h.morphAttributes[f] = m.map(x => x.getAttribute(f));
      return h.computeBoundingSphere(), m.forEach(f => f.dispose()), {
        cell: h,
        disc: I1("disc", [0, 0, 0], 2)
      };
    }, []),
    c = () => r("tonicity", (e.tonicity + 1) % 3),
    d = o.shape === "lysed";
  oe((h, m) => {
    if (!a.current?.morphTargetInfluences) return;
    ["crenated", "swollen", "lysed"].forEach((x, p) => {
      n.current[p] = Ce.damp(n.current[p], o.shape === x ? 1 : 0, 10, Math.min(m, .05)), a.current.morphTargetInfluences[p] = n.current[p];
    });
    const f = n.current[2];
    i.membrane.opacity = 1 - .72 * f, i.membrane.depthWrite = f < .15, i.plume.opacity = .46 * f;
  });
  const u = d ? "溶血示意 · 膜残影" : o.shape === "swollen" ? "低渗膨胀 · 尚未破裂" : o.shape === "crenated" ? "高渗皱缩" : "双面凹 · 成熟人红细胞";
  return t.jsx(Ra, {
    children: t.jsxs("group", {
      position: [.1, 2.55, 0],
      children: [t.jsx("group", {
        position: [-1.56, -.12, -.24],
        rotation: [-.37, -.33, .24],
        scale: .73,
        children: t.jsx(me, {
          geometry: l.disc,
          kind: "guard"
        })
      }), t.jsxs("group", {
        position: [.75, .01, .08],
        rotation: [-.47, .24, -.13],
        scale: 1.23,
        children: [t.jsx("mesh", {
          ref: a,
          args: [l.cell, i.membrane],
          dispose: null,
          onClick: h => {
            h.stopPropagation(), c();
          }
        }), t.jsx("sprite", {
          args: [i.plume],
          position: [1.11, .03, .07],
          scale: [2.48, 1.17, 1],
          dispose: null
        })]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-1.73, -1.11, .14],
          children: "等渗形态参考"
        }), t.jsx(y, {
          at: [.83, 1.46, .3],
          children: u
        }), d && t.jsx(y, {
          at: [1.86, -.65, .4],
          children: "血红蛋白释放至外液"
        }), !d && e.tonicity !== 0 && t.jsxs(t.Fragment, {
          children: [[-1, 1].map(h => {
            const m = [.75 + h * 1.27, .01, .58],
              f = [.75 + h * 1.77, .01, .58];
            return t.jsx(de, {
              from: e.tonicity === 1 ? m : f,
              to: e.tonicity === 1 ? f : m,
              color: "#94bfc7"
            }, h);
          }), t.jsxs(y, {
            at: [.75, -1.42, .32],
            children: [o.direction, " · 示意方向"]
          })]
        }), t.jsx(Ko, {
          label: "切换外液张力",
          onClick: c
        })]
      })]
    })
  });
}
const Scene = cv;

export { Scene };
export default Scene;
