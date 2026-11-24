// 3D 交互场景组件：模拟膈肌运动与肺通气 (bio-breathing)
import { Me, Qt, Re, U, Ux, Xe, _a, dt, j, k, lr, oe, q, re, t, tx, y, ye } from "../../../_shared/runtime.js";
import { ga, jd } from "./model.js";

function qj(e) {
  const s = [],
    r = [],
    o = [];
  for (let l = 0; l <= 22; l++) for (let c = 0; c <= 80; c++) {
    const d = l / 22,
      u = c / 80 * Math.PI * 2,
      h = ga.radius * d;
    s.push(h * Math.cos(u), e + (ga.rimY - e) * d * d, h * Math.sin(u)), r.push(.5 + d * Math.cos(u) * .5, .5 + d * Math.sin(u) * .5);
  }
  for (let l = 0; l < 22; l++) for (let c = 0; c < 80; c++) {
    const d = l * 81 + c;
    o.push(d, d + 1, d + 80 + 2, d, d + 80 + 2, d + 80 + 1);
  }
  const i = new Xe();
  return i.setAttribute("position", new re(s, 3)), i.setAttribute("uv", new re(r, 2)), i.setIndex(o), i.computeVertexNormals(), i;
}
const vm = new tx([[1.48, 1.15], [1.48, 3.6], [1.45, 3.85], [1.3, 4.12], [.95, 4.35], [.45, 4.53], [.28, 4.6], [.28, 4.85]].map(([e, s]) => new Re(e, s))).getPoints(96);
const Jj = new tx([[0, -1.35], [.16, -1.31], [.37, -1.15], [.52, -.87], [.55, -.62], [.44, -.38], [.19, -.18], [.065, -.12], [.065, 0]].map(([e, s]) => new Re(e, s))).getPoints(72).map(e => new Re(Math.max(0, e.x), e.y));
function Kj({
  p: e,
  change: s,
  drag: r,
  release: o,
  guides: a
}) {
  const n = Ux(),
    i = jd(e),
    l = j.useRef(null),
    c = j.useRef(i.pull),
    d = j.useRef(0),
    u = j.useRef(0),
    h = j.useMemo(() => qj(i.centerY), [i.centerY]);
  j.useEffect(() => () => h.dispose(), [h]);
  const m = lr(x => s("pull", Math.round(Math.max(-100, Math.min(100, (ga.restCenterY + .78 - x.y + u.current) / ga.centerTravel * 100)) / 5) * 5), r, o),
    f = {
      ...m,
      onPointerDown: x => {
        u.current = x.point.y - (.78 + i.centerY), m.onPointerDown(x);
      }
    };
  return oe((x, p) => {
    const g = i.pull - c.current;
    Math.abs(g) > .001 ? (d.current = i.working ? Math.sign(g) : 0, c.current = i.pull) : d.current *= Math.exp(-p * 8), i.working || (d.current = 0), l.current && (l.current.visible = Math.abs(d.current) > .025, l.current.children.forEach((b, v) => {
      b.position.y = 4.85 + ((-performance.now() * 6e-4 * Math.sign(d.current) + v / 5) % 1 + 1) % 1 * .65;
    }));
  }), t.jsxs("group", {
    position: [0, .78, 0],
    children: [t.jsx(Me, {
      width: 7.5,
      depth: 3.5
    }), [-1, 1].map(x => t.jsxs("group", {
      children: [t.jsx(k, {
        from: [x * 1.7, .1, .4],
        to: [x * 1.7, 1.13, .4],
        radius: .075,
        color: "#8b9695"
      }), t.jsx(k, {
        from: [x * 1.7, 1.13, .4],
        to: [x * 1.4, 1.13, .4],
        radius: .075
      }), t.jsxs("mesh", {
        position: [x * 1.7, .08, .4],
        children: [t.jsx("cylinderGeometry", {
          args: [.27, .32, .16, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#293d44",
          metalness: .4,
          roughness: .38
        })]
      })]
    }, x)), t.jsxs("mesh", {
      renderOrder: 5,
      children: [t.jsx("latheGeometry", {
        args: [vm, 96]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt,
        opacity: .14
      })]
    }), [1.15, 1.19].map(x => t.jsxs("mesh", {
      position: [0, x, 0],
      rotation: [Math.PI / 2, 0, 0],
      renderOrder: 6,
      children: [t.jsx("torusGeometry", {
        args: [1.48, .035, 16, 80]
      }), t.jsx("meshPhysicalMaterial", {
        ..._a
      })]
    }, x)), t.jsxs("mesh", {
      renderOrder: 4,
      children: [t.jsx("latheGeometry", {
        args: [vm.map(x => new Re(Math.max(.02, x.x - .024), x.y)), 96]
      }), t.jsx("meshPhysicalMaterial", {
        ...Qt,
        opacity: .045
      })]
    }), t.jsx(dt, {
      at: [0, 4.8, 0],
      radius: .29
    }), [-1, 1].map(x => t.jsxs("group", {
      position: [x * 1.48, 1.15, .4],
      children: [t.jsxs("mesh", {
        children: [t.jsx("boxGeometry", {
          args: [.16, .18, .25]
        }), t.jsx("meshStandardMaterial", {
          color: "#7d8b8c",
          metalness: .7,
          roughness: .36
        })]
      }), t.jsxs("mesh", {
        position: [x * .075, .03, .15],
        rotation: [Math.PI / 2, 0, 0],
        children: [t.jsx("cylinderGeometry", {
          args: [.052, .052, .08, 20]
        }), t.jsx("meshStandardMaterial", {
          color: "#c0c8c7",
          metalness: .75,
          roughness: .29
        })]
      })]
    }, "clamp" + x)), t.jsx(ye, {
      points: [[0, 5.45, 0], [0, 4.1, 0], [0, 3.9, 0]],
      radius: .075
    }), [-1, 1].map(x => t.jsxs("group", {
      children: [t.jsx(ye, {
        points: [[0, 3.9, 0], [x * .34, 3.65, 0], [x * .72, 3.42, 0], [x * .72, 3.3, 0]],
        radius: .065
      }), t.jsxs("group", {
        position: [x * .72, 3.3, 0],
        scale: i.balloonScale,
        children: [t.jsx("mesh", {
          castShadow: !0,
          material: x < 0 ? n.latexLeft : n.latexRight,
          children: t.jsx("latheGeometry", {
            args: [Jj, 80]
          })
        }), t.jsxs("mesh", {
          position: [0, -.055, 0],
          rotation: [Math.PI / 2, 0, 0],
          children: [t.jsx("torusGeometry", {
            args: [.07, .025, 12, 36]
          }), t.jsx("meshStandardMaterial", {
            color: "#cfbbb0",
            roughness: .6
          })]
        })]
      })]
    }, x)), t.jsx("mesh", {
      geometry: h,
      material: n.rubber,
      castShadow: !0,
      receiveShadow: !0,
      ...f
    }), t.jsxs("group", {
      position: [0, i.centerY - .09, 0],
      ...f,
      children: [t.jsx(k, {
        from: [0, .09, 0],
        to: [0, -.39, 0],
        radius: .055,
        color: "#83b8ad"
      }), t.jsx("group", {
        position: [0, -.55, 0],
        children: t.jsxs("mesh", {
          children: [t.jsx("torusGeometry", {
            args: [.16, .042, 16, 48]
          }), t.jsx("meshStandardMaterial", {
            color: "#99c8b7",
            roughness: .3,
            metalness: .2
          })]
        })
      })]
    }), !e.sealed && t.jsxs("group", {
      position: [1.48, 2.8, 0],
      children: [t.jsxs("mesh", {
        rotation: [0, 0, Math.PI / 2],
        children: [t.jsx("cylinderGeometry", {
          args: [.14, .14, .2, 32]
        }), t.jsx("meshStandardMaterial", {
          color: "#101b20"
        })]
      }), t.jsx(k, {
        from: [0, 0, 0],
        to: [.4, 0, 0],
        radius: .05,
        color: "#a7d6cc"
      }), a && t.jsx(y, {
        at: [.65, 0, 0],
        children: "漏气口开启"
      })]
    }), !e.airway && t.jsxs("group", {
      position: [0, 5.1, 0],
      children: [t.jsxs("mesh", {
        children: [t.jsx("boxGeometry", {
          args: [.55, .16, .22]
        }), t.jsx("meshStandardMaterial", {
          color: "#a36646",
          roughness: .45,
          metalness: .4
        })]
      }), t.jsx(k, {
        from: [-.2, .17, 0],
        to: [-.2, -.17, 0],
        radius: .04
      })]
    }), t.jsx("group", {
      ref: l,
      children: Array.from({
        length: 5
      }, (x, p) => t.jsxs("mesh", {
        children: [t.jsx("sphereGeometry", {
          args: [.035, 12, 8]
        }), t.jsx("meshStandardMaterial", {
          color: "#b5dfe6",
          emissive: "#689aa3",
          emissiveIntensity: .3
        })]
      }, p))
    }), a && t.jsxs(t.Fragment, {
      children: [t.jsx(y, {
        at: [1.65, 4.4, 0],
        children: "钟罩：胸廓模型"
      }), t.jsx(y, {
        at: [-1.55, 2.8, .35],
        children: "气球：肺模型"
      }), t.jsx(y, {
        at: [1.3, .65, .5],
        children: "橡皮膜：膈模型"
      }), t.jsx(U, {
        at: [0, .25, 1.45],
        label: "下拉橡皮膜 ↓",
        onClick: () => s("pull", Math.min(100, e.pull + 25))
      }), t.jsx(U, {
        at: [2.5, .25, .5],
        label: "上推 ↑",
        onClick: () => s("pull", Math.max(-100, e.pull - 25))
      }), t.jsx(q, {
        points: [[0, 5.6, 0], [0, 5.9, 0]],
        color: "#b4d5d6"
      }), t.jsx(y, {
        at: [-.6, 5.65, 0],
        children: "气管通向外界"
      })]
    })]
  });
}
const Scene = Kj;

export { Scene };
export default Scene;
