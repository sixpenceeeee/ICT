// 3D 交互场景组件：研究使用动滑轮是否省功 (pulley-work)
import { $e, Bs, Le, Me, Mo, Os, R, Sn, U, k, q, t, ws, y } from "../../../_shared/runtime.js";
import { X5 } from "./model.js";

function M9(e) {
  const o = e * 3,
    a = .3 + o,
    n = 1.15 + o,
    i = 2 + 2 * o,
    l = 4.7,
    c = a + .3195 + .25;
  return {
    scale: 3,
    r: .24,
    rise: o,
    loadY: a,
    movingY: n,
    freeY: i,
    anchorY: l,
    directHookY: c,
    directGaugeY: c + 1.16 * Os,
    movingGaugeY: i + 1.16 * Os,
    ropeLength: l - n + Math.PI * .24 + i - n,
    angle: o / .24,
    markerY: a + .018
  };
}
function F9({
  x: e,
  y: s,
  angle: r
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsxs("group", {
      position: [e, s, 0],
      rotation: [0, 0, r],
      children: [t.jsxs("mesh", {
        rotation: [Math.PI / 2, 0, 0],
        castShadow: !0,
        children: [t.jsx("cylinderGeometry", {
          args: [.228, .228, .12, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#b3a176",
          metalness: .8,
          roughness: .26
        })]
      }), [-.075, .075].map(o => t.jsxs("mesh", {
        position: [0, 0, o],
        children: [t.jsx("torusGeometry", {
          args: [.24, .016, 10, 48]
        }), t.jsx("meshStandardMaterial", {
          color: "#c0c6bd",
          metalness: .85,
          roughness: .24
        })]
      }, o)), [0, 1, 2].map(o => t.jsx("group", {
        rotation: [0, 0, o * Math.PI / 3],
        children: t.jsx(k, {
          from: [-.18, 0, .1],
          to: [.18, 0, .1],
          radius: .012
        })
      }, o))]
    }), t.jsx(k, {
      from: [e, s, -.15],
      to: [e, s, .15],
      radius: .03
    }), [-.14, .14].map(o => t.jsx(k, {
      from: [e, s, o],
      to: [e, s - .38, o],
      radius: .024
    }, o)), t.jsx(k, {
      from: [e, s - .38, -.14],
      to: [e, s - .38, .14],
      radius: .024
    })]
  });
}
function of({
  x: e,
  y: s,
  hookX: r
}) {
  return t.jsxs(t.Fragment, {
    children: [t.jsx(R, {
      at: [e, .08, -.55],
      size: [.5, .16, .5]
    }), t.jsx(k, {
      from: [e, .16, -.55],
      to: [e, 4.9, -.55],
      radius: .04
    }), t.jsx(R, {
      at: [e, s, -.55],
      size: [.18, .22, .2],
      color: "#957f57"
    }), t.jsx(k, {
      from: [e, s, -.55],
      to: [r, s, -.55],
      radius: .025
    }), t.jsx(k, {
      from: [r, s, -.55],
      to: [r, s, 0],
      radius: .025
    })]
  });
}
function I9({
  p: e,
  guides: s,
  change: r,
  drag: o
}) {
  const a = X5(e.mass / 1e3, e.pulleyMass / 1e3, e.resistance, e.height / 100),
    n = M9(e.height / 100),
    i = -1.55,
    l = 1.15,
    c = Sn(e.height, h => (h.y - .75 - .3) / .03, h => r("height", Math.round($e(h, 0, 30))), o),
    d = Sn(e.height, h => (h.y - .75 - 2) / .06, h => r("height", Math.round($e(h, 0, 30))), o),
    u = [[l - n.r, n.anchorY, 0], [l - n.r, n.movingY, 0], ...Array.from({
      length: 33
    }, (h, m) => [l - n.r * Math.cos(m * Math.PI / 32), n.movingY - n.r * Math.sin(m * Math.PI / 32), 0]), [l + n.r, n.freeY, 0]];
  return t.jsxs("group", {
    position: [.5, .75, 0],
    children: [t.jsx(Me, {
      width: 6.5,
      depth: 3.2
    }), t.jsx(Mo, {
      x: .15,
      z: -.55,
      height: 4.82,
      arm: l - n.r - .15
    }), t.jsx(k, {
      from: [l - n.r, 4.7, -.55],
      to: [l - n.r, 4.7, 0],
      radius: .025
    }), t.jsx(of, {
      x: -2.45,
      y: n.directGaugeY + .08 * Os,
      hookX: i
    }), t.jsx(of, {
      x: 2.45,
      y: n.movingGaugeY + .08 * Os,
      hookX: l + n.r
    }), t.jsx(R, {
      at: [l + .55, .07, -.55],
      size: [.4, .14, .4]
    }), t.jsx(R, {
      at: [l + .55, 1.72, -.55],
      size: [.075, 3.3, .1],
      color: "#98a5a7"
    }), t.jsx(R, {
      at: [l + .55, n.movingY, -.55],
      size: [.23, .4, .24],
      color: "#697c83"
    }), t.jsx(k, {
      from: [l + .55, n.movingY, -.55],
      to: [l, n.movingY, -.55],
      radius: .035
    }), t.jsx(k, {
      from: [l, n.movingY, -.55],
      to: [l, n.movingY, -.15],
      radius: .035
    }), t.jsxs("group", {
      ...c,
      children: [t.jsx(ws, {
        at: [i, n.loadY, 0],
        grams: e.mass,
        scale: .9
      }), t.jsx(ws, {
        at: [l, n.loadY, 0],
        grams: e.mass,
        scale: .9
      }), t.jsx(F9, {
        x: l,
        y: n.movingY,
        angle: n.angle
      })]
    }), t.jsx(k, {
      from: [i, n.loadY + .3195, 0],
      to: [i, n.directHookY, 0],
      radius: .013
    }), t.jsx("group", {
      position: [i, n.directGaugeY, 0],
      scale: Os,
      ...c,
      children: t.jsx(Bs, {
        value: a.loadWeight,
        max: 10
      })
    }), t.jsx(k, {
      from: [l, n.loadY + .3195, 0],
      to: [l, n.movingY - .38, 0],
      radius: .015
    }), t.jsx(q, {
      points: u,
      color: "#dbc79b",
      lineWidth: 3.1
    }), t.jsx("group", {
      position: [l + n.r, n.movingGaugeY, 0],
      scale: Os,
      ...d,
      children: t.jsx(Bs, {
        value: a.pull,
        max: 10
      })
    }), t.jsx(R, {
      at: [-.72, .06, .45],
      size: [.3, .12, .35]
    }), t.jsx(k, {
      from: [-.72, .12, .45],
      to: [-.72, 1.45, .45],
      radius: .024
    }), t.jsx(Le, {
      at: [-.72, .318 + .45, .52],
      vertical: !0,
      length: .9,
      max: 30,
      unit: "cm"
    }), [.4, 1.15].map(h => t.jsx(k, {
      from: [-.72, h, .45],
      to: [-.72, h, .5],
      radius: .025
    }, h)), t.jsx(q, {
      points: [[i, n.markerY, .42], [l, n.markerY, .42]],
      color: "#92baca",
      dashed: !0,
      dashSize: .06,
      gapSize: .04
    }), s && t.jsxs(t.Fragment, {
      children: [t.jsxs(y, {
        at: [i, 3.5, 0],
        children: ["直接提升 · ", a.loadWeight.toFixed(3), " N"]
      }), t.jsxs(y, {
        at: [l, 5.15, 0],
        children: ["动滑轮 · 绳端上提 ", 2 * e.height, " cm"]
      }), t.jsxs(y, {
        at: [l - .9, n.movingY + .45, .2],
        children: ["固定段 ", a.fixedTension.toFixed(3), " N"]
      }), t.jsxs(y, {
        at: [l + 1.2, n.movingY + .45, .2],
        children: ["拉力 ", a.pull.toFixed(3), " N"]
      })]
    }), t.jsx(U, {
      at: [1.9, .16, 1.25],
      label: "共同提升 5 cm",
      onClick: () => r("height", Math.min(30, e.height + 5))
    })]
  });
}
const Scene = I9;

export { Scene };
export default Scene;
