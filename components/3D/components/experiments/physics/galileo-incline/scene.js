// 3D 交互场景组件：伽利略理想斜面实验 (galileo-incline)
import { Hi, Le, Me, Mi, R, Th, U, as, j, k, oe, p9, q, t, y } from "../../../_shared/runtime.js";
import { B5, hn } from "./model.js";

function h9(e, s) {
  const r = Th(e, s),
    o = [];
  o.push({
    x: r.start.x - .04 * Math.cos(as),
    y: e + .04 * Math.sin(as),
    angle: -as
  }), o.push(r.left);
  for (let n = 1; n <= 80; n++) o.push(Mi(-as + (as + r.rightAngle) * n / 80));
  const a = r.rightLength + .055;
  return o.push({
    x: r.right.x + a * Math.cos(r.rightAngle),
    y: r.right.y + a * Math.sin(r.rightAngle),
    angle: r.rightAngle
  }), o.map(n => ({
    ...n,
    centerY: n.y + hn,
    surfaceX: n.x + hn * Math.sin(n.angle),
    surfaceY: n.y + hn * (1 - Math.cos(n.angle))
  }));
}
function g9({
  p: e,
  time: s,
  guides: r,
  release: o,
  change: a
}) {
  const l = j.useRef(null),
    c = j.useRef(null),
    d = j.useRef(null),
    u = hn,
    h = Th(e.height / 100, e.angle),
    m = j.useMemo(() => h9(e.height / 100, e.angle), [e.height, e.angle]),
    f = m[m.length - 1],
    x = m[0];
  return oe(() => {
    const p = B5(e.height / 100, e.angle, e.mass / 1e3, s.current);
    l.current && l.current.position.set(p.x, p.centerHeight, 0), c.current && (c.current.rotation.z = p.rotationAngle), d.current && (d.current.visible = s.current === 0);
  }), t.jsxs("group", {
    position: [.05, .75, 0],
    children: [t.jsx("group", {
      position: [1.2, 0, 0],
      children: t.jsx(Me, {
        width: 8.8,
        depth: 2.8
      })
    }), t.jsxs("group", {
      position: [0, .12 * 5.4, 0],
      scale: 5.4,
      children: [t.jsx(p9, {
        points: m
      }), [x, m[1], f].map((p, g) => t.jsxs("group", {
        children: [t.jsx(R, {
          at: [p.surfaceX, -.12 / 2 - .006, 0],
          size: [.085, .12 - .012, .21],
          color: "#52676b"
        }), t.jsx(k, {
          from: [p.surfaceX, -.012, -.055],
          to: [p.surfaceX, p.surfaceY - .008, -.055],
          radius: .005
        }), t.jsx(k, {
          from: [p.surfaceX, -.012, .055],
          to: [p.surfaceX, p.surfaceY - .008, .055],
          radius: .005
        })]
      }, g)), t.jsx(R, {
        at: [0, -.12 / 2 - .006, 0],
        size: [.13, .12 - .012, .21],
        color: "#52676b"
      }), t.jsx("group", {
        ref: l,
        position: [h.start.x, e.height / 100 + u, 0],
        onClick: Hi(o),
        children: t.jsxs("group", {
          ref: c,
          children: [t.jsxs("mesh", {
            castShadow: !0,
            children: [t.jsx("sphereGeometry", {
              args: [u, 40, 28]
            }), t.jsx("meshStandardMaterial", {
              color: "#c2c9c8",
              metalness: .87,
              roughness: .2
            })]
          }), t.jsxs("mesh", {
            children: [t.jsx("sphereGeometry", {
              args: [u + 1e-5, 48, 6, 0, 2 * Math.PI, Math.PI / 2 - .035, .07]
            }), t.jsx("meshStandardMaterial", {
              color: "#414c49",
              roughness: .55
            })]
          })]
        })
      }), t.jsx("group", {
        ref: d,
        children: t.jsx(k, {
          from: [h.start.x + (u + .004) * Math.cos(h.start.angle), e.height / 100 + u + (u + .004) * Math.sin(h.start.angle), -.095],
          to: [h.start.x + (u + .004) * Math.cos(h.start.angle), e.height / 100 + u + (u + .004) * Math.sin(h.start.angle), .095],
          radius: .004,
          color: "#b45742"
        })
      }), r && t.jsxs("group", {
        scale: 1 / 5.4,
        children: [t.jsx(q, {
          points: [[x.x * 5.4, e.height / 100 * 5.4 + u * 5.4, .12 * 5.4], [f.x * 5.4, e.height / 100 * 5.4 + u * 5.4, .12 * 5.4]],
          color: "#d5b26e",
          dashed: !0,
          dashSize: .08,
          gapSize: .06
        }), t.jsxs(y, {
          at: [h.start.x * 5.4, e.height / 100 * 5.4 + .5, 0],
          children: ["球心释放高度 ", e.height, " cm"]
        }), t.jsx(y, {
          at: [Math.max(.3, f.x * .65) * 5.4, Math.max(.2, f.y + .1) * 5.4, 0],
          children: e.angle === 0 ? "水平极限 · 不会自行停止" : `右坡 ${e.angle}° · 回升至相同高度`
        })]
      })]
    }), t.jsx(Le, {
      at: [2.7, .135, .65],
      length: 5.4,
      max: 100
    }), t.jsx(R, {
      at: [-2.75, .06, .4],
      size: [.35, .12, .24]
    }), t.jsx(k, {
      from: [-2.75, .12, .41],
      to: [-2.75, (.12 + u) * 5.4 + 1.08, .41],
      radius: .02
    }), t.jsx(Le, {
      at: [-2.75, (.12 + u) * 5.4 + .54, .45],
      length: 1.08,
      max: 20,
      vertical: !0
    }), t.jsx(U, {
      at: [-1.6, .02, 1.65],
      label: "释放滚动球",
      onClick: o
    }), t.jsx(U, {
      at: [1.2, .02, 1.65],
      label: "降低右坡",
      onClick: () => a("angle", e.angle >= 10 ? e.angle - 10 : 30)
    })]
  });
}
const Scene = g9;

export { Scene };
export default Scene;
