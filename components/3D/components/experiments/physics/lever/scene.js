// 3D 交互场景组件：探究杠杆的平衡条件 (lever)
import { Ce, Fr, R, Ve, de, fm, j, k, oe, q, t, y, yx } from "../../../_shared/runtime.js";
import { bu } from "./model.js";

function Gw({
  p: e,
  guides: s,
  change: r
}) {
  const o = j.useRef(null),
    a = j.useRef(null),
    n = j.useRef(null),
    i = bu(e.leftCount * .05, e.leftHook * .05, e.rightCount * .05, e.rightHook * .05);
  return oe((l, c) => {
    if (!o.current) return;
    const d = Ce.damp(o.current.rotation.z, i.tilt, 6, Math.min(c, .05));
    o.current.rotation.z = d, a.current && (a.current.rotation.z = -d), n.current && (n.current.rotation.z = -d);
  }), t.jsxs("group", {
    children: [t.jsx(yx, {
      width: 2
    }), t.jsx(k, {
      from: [0, .2, 0],
      to: [0, 2.3, 0],
      radius: .06
    }), t.jsx(R, {
      at: [0, 2.1, -.15],
      size: [.4, .5, .2],
      color: "#434b54"
    }), t.jsxs("mesh", {
      position: [0, 2.1, .15],
      rotation: [Math.PI / 2, 0, 0],
      children: [t.jsx("cylinderGeometry", {
        args: [.09, .09, .2, 32]
      }), t.jsx("meshStandardMaterial", {
        color: "#cfad6c",
        metalness: .8,
        roughness: .25
      })]
    }), t.jsx(Ve, {
      position: [0, 2.1, .252],
      size: [.07, .012, .004],
      color: "#655033"
    }), t.jsxs("group", {
      ref: o,
      position: [0, 2.1, 0],
      children: [t.jsx(R, {
        size: [4.7, .18, .16],
        color: "#bac2c8"
      }), Array.from({
        length: 25
      }, (l, c) => t.jsx(Ve, {
        position: [(c - 12) * .18, .03, .09],
        size: [.009, c % 2 === 0 ? .1 : .055, .008],
        color: "#313b45"
      }, c)), [-1, 1].map(l => t.jsxs("group", {
        children: [t.jsx(k, {
          from: [l * 2.35, 0, 0],
          to: [l * 2.52, 0, 0],
          radius: .025
        }), t.jsxs("mesh", {
          position: [l * 2.42, 0, 0],
          rotation: [0, 0, Math.PI / 2],
          children: [t.jsx("cylinderGeometry", {
            args: [.09, .09, .12, 24]
          }), t.jsx("meshStandardMaterial", {
            color: "#97896d",
            metalness: .8,
            roughness: .3
          })]
        })]
      }, l)), [-1, 1].flatMap(l => Array.from({
        length: 6
      }, (c, d) => {
        const u = d + 1,
          h = l * u * .36;
        return t.jsxs("group", {
          position: [h, 0, 0],
          children: [t.jsxs("mesh", {
            position: [0, -.13, .02],
            children: [t.jsx("torusGeometry", {
              args: [.045, .012, 8, 20]
            }), t.jsx("meshStandardMaterial", {
              color: "#697680",
              metalness: .7,
              roughness: .35
            })]
          }), t.jsx(Fr, {
            position: [0, .3, .08],
            center: !0,
            zIndexRange: [10, 0],
            children: t.jsx("button", {
              className: "hook-button " + ((l < 0 ? e.leftHook : e.rightHook) === u ? "selected" : ""),
              "aria-label": `${l < 0 ? "左" : "右"}挂点 ${u}`,
              onClick: () => r(l < 0 ? "leftHook" : "rightHook", u),
              children: u
            })
          })]
        }, h);
      })), t.jsxs("group", {
        position: [-e.leftHook * .36, -.14, 0],
        ref: a,
        children: [t.jsx(fm, {
          at: [0, 0, 0],
          count: e.leftCount
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(de, {
            from: [.23, -.4, 0],
            to: [.23, -1, 0],
            color: "#8fc4dc"
          }), t.jsxs(y, {
            at: [-.25, -.55 - e.leftCount * .1, 0],
            tone: "blue",
            children: [e.leftCount * 50, " g"]
          })]
        })]
      }), t.jsxs("group", {
        position: [e.rightHook * .36, -.14, 0],
        ref: n,
        children: [t.jsx(fm, {
          at: [0, 0, 0],
          count: e.rightCount
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(de, {
            from: [-.23, -.4, 0],
            to: [-.23, -1, 0],
            color: "#e6b965"
          }), t.jsxs(y, {
            at: [.25, -.55 - e.rightCount * .1, 0],
            tone: "amber",
            children: [e.rightCount * 50, " g"]
          })]
        })]
      })]
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsx(q, {
        points: [[-2.3, 2.1, -.15], [2.3, 2.1, -.15]],
        dashed: !0,
        dashSize: .07,
        gapSize: .05,
        color: "#6e7e8c"
      }), t.jsx(y, {
        at: [0, 2.9, 0],
        children: "每格 5 cm · 点击数字移动挂点"
      }), t.jsx(y, {
        at: [0, .55, .5],
        children: "支点 O · 水平时读取力臂"
      })]
    })]
  });
}
const Scene = Gw;

export { Scene };
export default Scene;
