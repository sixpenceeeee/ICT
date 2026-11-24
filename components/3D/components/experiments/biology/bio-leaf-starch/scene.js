// 3D 交互场景组件：绿叶在光下制造有机物 (bio-leaf-starch)
import { B, Ce, Fe, Ge, Hr, Me, Mt, Pe, Pn, U, Ux, ae, bn, j, k, oe, t, tt, x0, y, zc } from "../../../_shared/runtime.js";
import { mi } from "./model.js";

function Ij() {
  return t.jsxs(t.Fragment, {
    children: [t.jsxs("mesh", {
      rotation: [-Math.PI / 2, 0, 0],
      position: [0, .055, 0],
      receiveShadow: !0,
      children: [t.jsx("circleGeometry", {
        args: [1.25, 80]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#eee9da",
        roughness: .33,
        clearcoat: .45
      })]
    }), t.jsxs("mesh", {
      position: [0, .09, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [1.28, 1.25, .1, 80, 1, !0]
      }), t.jsx("meshPhysicalMaterial", {
        color: "#e0edef",
        roughness: .16,
        metalness: .15,
        side: ae
      })]
    }), t.jsxs("mesh", {
      position: [0, .14, 0],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("torusGeometry", {
        args: [1.27, .022, 12, 80]
      }), t.jsx("meshStandardMaterial", {
        color: "#dce7e2",
        roughness: .2,
        metalness: .25
      })]
    })]
  });
}
function Yj() {
  const e = j.useRef(null);
  return j.useLayoutEffect(() => {
    if (!e.current) return;
    const s = new Hr(),
      r = new B();
    for (let o = 0; o < 96; o++) {
      const a = o * 2.3999,
        n = Math.sqrt(Fe(o)) * .53,
        i = .017 + .022 * Fe(o + 4);
      s.position.set(Math.cos(a) * n, .776 + i * .35, Math.sin(a) * n), s.scale.set(i, i * .6, i * .8), s.rotation.set(Fe(o) * 3, Fe(o + 2) * 3, Fe(o + 3) * 3), s.updateMatrix(), e.current.setMatrixAt(o, s.matrix), e.current.setColorAt(o, r.set(o % 7 === 0 ? "#b7ad8a" : o % 3 ? "#57483a" : "#77614a"));
    }
    e.current.instanceMatrix.needsUpdate = !0, e.current.instanceColor && (e.current.instanceColor.needsUpdate = !0);
  }, []), t.jsxs("instancedMesh", {
    ref: e,
    args: [void 0, void 0, 96],
    castShadow: !0,
    receiveShadow: !0,
    children: [t.jsx("icosahedronGeometry", {
      args: [1, 1]
    }), t.jsx("meshStandardMaterial", {
      roughness: .94
    })]
  });
}
function Xj({
  p: e,
  time: s,
  paper: r
}) {
  const o = j.useRef(null),
    [a, n] = j.useState({
      stage: 0,
      bleached: !1,
      tested: !1
    }),
    i = j.useRef("");
  oe(() => {
    const c = s.current,
      d = mi(e, c),
      u = `${d.stage}:${d.decolored}:${d.tested}`;
    if (u !== i.current && (i.current = u, n({
      stage: d.stage,
      bleached: d.decolored,
      tested: d.tested
    })), !o.current) return;
    const h = [[-2.9, 3.45, 0, 1, 0], [-.75, 1.5, .1, .32, 0], [.08, 1.6, 0, .29, 0], [1.3, .63, -.8, .28, 0], [2.72, .1, .8, .69, -Math.PI / 2]];
    e.alcohol !== 1 && (h[2] = h[1]);
    const m = h[Math.max(0, d.stage - 1)],
      f = h[d.stage],
      x = d.stage === 0 ? 1 : Ce.smoothstep(c % 2 / .5, 0, 1);
    o.current.position.set(Ce.lerp(m[0], f[0], x), Ce.lerp(m[1], f[1], x), Ce.lerp(m[2], f[2], x)), o.current.scale.setScalar(Ce.lerp(m[3], f[3], x)), o.current.rotation.set(Ce.lerp(m[4], f[4], x), 0, 0), c >= 10 && (o.current.position.set(f[0], f[1], f[2]), o.current.scale.setScalar(f[3]), o.current.rotation.x = f[4]);
  });
  const l = e.dark === 1 && e.light === 1;
  return t.jsxs("group", {
    ref: o,
    position: [-2.9, 3.45, 0],
    children: [t.jsx(zc, {
      detail: !0,
      color: a.bleached ? "#dfd5a2" : "#4f8c3c",
      covered: e.cover / 100,
      stained: a.tested && a.bleached,
      positive: l,
      unknown: e.dark === 0
    }), a.stage === 0 && t.jsx("mesh", {
      position: [0, 0, .08],
      material: r,
      castShadow: !0,
      children: t.jsx("boxGeometry", {
        args: [1.85, e.cover / 100 * 2.8, .08]
      })
    })]
  });
}
function Zj(e) {
  const s = Ux(),
    {
      p: r,
      time: o,
      guides: a,
      change: n
    } = e,
    i = j.useRef(null),
    [l, c] = j.useState(0),
    d = j.useRef(""),
    [u, h] = j.useState(!1),
    [m, f] = j.useState(!1);
  return oe(() => {
    const x = mi(r, o.current),
      p = `${x.stage}:${x.decolored}:${o.current >= 9.5}`;
    d.current !== p && (d.current = p, c(x.stage), h(x.decolored), f(o.current >= 9.5)), i.current && (i.current.visible = r.iodine === 1 && o.current >= 8.4 && o.current < 9.25, i.current.position.y = 1.45 - (o.current - 8.4) * 2 % 1 * 1.1);
  }), t.jsxs("group", {
    position: [0, .78, 0],
    children: [t.jsx(Me, {
      width: 9,
      depth: 4
    }), t.jsxs("group", {
      position: [-3.4, 0, -.2],
      children: [t.jsx("mesh", {
        position: [0, .38, 0],
        material: s.terracotta,
        castShadow: !0,
        children: t.jsx("cylinderGeometry", {
          args: [.61, .44, .76, 64]
        })
      }), t.jsx("mesh", {
        position: [0, .74, 0],
        rotation: [Math.PI / 2, 0, 0],
        material: s.terracotta,
        castShadow: !0,
        children: t.jsx("torusGeometry", {
          args: [.6, .045, 12, 64]
        })
      }), t.jsx(Yj, {}), t.jsxs("mesh", {
        position: [0, .77, 0],
        rotation: [-Math.PI / 2, 0, 0],
        children: [t.jsx("circleGeometry", {
          args: [.57, 64]
        }), t.jsx("meshStandardMaterial", {
          color: "#362d24",
          roughness: 1
        })]
      }), t.jsx(k, {
        from: [0, .77, 0],
        to: [.5, 1.65, 0],
        radius: .045,
        color: "#698358"
      }), [-1, 1].map((x, p) => t.jsx("group", {
        position: [x * .55, 1.8 + p * .2, 0],
        rotation: [.3, 0, x * -.75],
        scale: .45,
        children: t.jsx(zc, {
          detail: !0
        })
      }, x))]
    }), r.light === 1 && l === 0 && t.jsx("directionalLight", {
      position: [-3, 7, 3],
      intensity: 1.4,
      color: "#fff0cb"
    }), t.jsx(x0, {
      at: [-.35, 0, 0],
      on: l === 1 || l === 2 && r.alcohol === 1
    }), t.jsx("group", {
      position: [-.35, .42, 0],
      scale: 1.1,
      children: t.jsx(bn, {
        fill: .78
      })
    }), t.jsxs("group", {
      position: [.08, .9, 0],
      children: [t.jsx(Pe, {
        at: [0, 1.05, 0],
        radius: .3,
        height: 2.1
      }), t.jsx("group", {
        position: [0, .03, 0],
        children: t.jsx(tt, {
          radius: .278,
          height: 1.95,
          fill: .58,
          color: u ? "#87aa5e" : "#d6ddd1"
        })
      })]
    }), t.jsx(Ge, {
      x: 1.05,
      z: -.55,
      height: 3.25,
      clampAt: 2.8,
      arm: -.97
    }), t.jsx("group", {
      position: [1.3, .02, -.8],
      scale: .65,
      children: t.jsx(bn, {
        fill: .8
      })
    }), t.jsx("group", {
      position: [2.72, .03, .8],
      children: t.jsx(Ij, {})
    }), t.jsx("group", {
      position: [3.45, 0, -.9],
      children: t.jsx(Mt, {
        at: [0, 0, 0],
        text: "碘液",
        color: "#6d4a32",
        onClick: () => n("iodine", 1 - r.iodine)
      })
    }), t.jsx(Pe, {
      at: [3.95, .25, .3],
      radius: .18,
      height: .5
    }), l === 4 && t.jsx(Pn, {
      at: m ? [3.95, .32, .3] : [2.72, 1.8, .8],
      onClick: () => n("iodine", 1 - r.iodine)
    }), t.jsx("group", {
      ref: i,
      position: [2.72, 1.4, .8],
      children: t.jsxs("mesh", {
        scale: [.045, .09, .045],
        children: [t.jsx("sphereGeometry", {
          args: [1, 16, 12]
        }), t.jsx("meshPhysicalMaterial", {
          color: "#9d611e",
          roughness: .2,
          clearcoat: 1
        })]
      })
    }), t.jsx(Xj, {
      ...e,
      paper: s.paper
    }), a && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [-3.4, 1.1, 1.2],
        children: l === 0 ? r.light ? "充分照光 · 两面遮光" : "不照光对照" : "取同一片实验叶"
      }), t.jsx(y, {
        at: [-.3, 3.45, 0],
        children: "电热水浴 · 酒精不接触明火"
      }), t.jsx(y, {
        at: [1.6, 1.1, -.8],
        children: "清水漂洗"
      }), t.jsx(y, {
        at: [2.72, 1.1, 1.5],
        children: l === 4 ? r.dark ? r.iodine ? "碘液显色结果" : "未加碘液" : "原有淀粉未排除 · 不确定" : "白色培养皿"
      }), t.jsxs(y, {
        at: [.2, 4.4, 0],
        children: [mi(r, l * 2).stageLabel, " · 压缩流程示意"]
      }), t.jsx(U, {
        at: [-3.4, .25, 1],
        label: `两面遮光 ${r.cover}% · 点击加宽`,
        onClick: () => n("cover", r.cover >= 60 ? 20 : r.cover + 10)
      })]
    })]
  });
}
const Scene = Zj;

export { Scene };
export default Scene;
