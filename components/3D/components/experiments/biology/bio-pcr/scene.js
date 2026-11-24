// 3D 交互场景组件：PCR扩增 (bio-pcr)
import { Bt, Ei, Ie, Ip, Ko, Lt, Mr, Ra, ce, de, i0, me, t, y, ya } from "../../../_shared/runtime.js";

const lM = "#79c4b0";
const tu = "#dcb279";
const T2 = ["#d4ae7b", "#79ad9c", "#cc877b", "#a69ac2"];
function uM(e, s) {
  const r = [];
  for (let o = 0; o < 2; o++) {
    const a = o ? -.57 : .57,
      n = o ? .245 : -.245,
      i = (h, m = !1) => [-1.44 + h * 2.88, a + .054 * Math.sin(h * 8 + o) + (m ? n : 0), .06 * Math.sin(h * 7 + o) + (m ? .02 : 0)],
      l = (h, m, f, x) => {
        const p = Array.from({
          length: 63
        }, (g, b) => i(h + (m - h) * b / 62, f));
        r.push(Ie(p, g => .049 + .009 * Math.sin(g * Math.PI * 30), x, 78, 11));
      };
    l(0, 1, !1, "#a296c1");
    const c = e > 0 && s,
      d = e === 2 ? o ? .1 : 0 : o ? .1 : .65,
      u = e === 2 ? o ? 1 : .9 : o ? .35 : .9;
    c && (l(o ? .1 : .65, o ? .35 : .9, !0, lM), e === 2 && l(o ? .35 : 0, o ? 1 : .65, !0, tu));
    for (let h = 0; h <= 16; h++) {
      const m = h / 16,
        f = i(m),
        x = i(m, !0),
        p = (h * 5 + Math.floor(h / 4)) % 4,
        g = c && m >= d && m <= u,
        b = [f[0], f[1] + n * .5, f[2] + .01];
      r.push(ya(f, b, T2[o ? p ^ 1 : p])), g && r.push(ya(x, b, T2[o ? p : p ^ 1]));
    }
  }
  return ce(r);
}
const p5 = Array.from({
  length: 12
}, (e, s) => [(s % 4 - 1.5) * .55, 0, (Math.floor(s / 4) - 1) * .52]);
function hM() {
  const e = new Mr();
  e.moveTo(-1.37, -1.02), e.lineTo(1.37, -1.02), e.lineTo(1.37, 1.02), e.lineTo(-1.37, 1.02), e.closePath();
  for (const [r,, o] of p5) {
    const a = new Ei();
    a.absarc(r, -o, .137, 0, Math.PI * 2, !0), e.holes.push(a);
  }
  const s = new i0(e, {
    depth: .105,
    bevelEnabled: !0,
    bevelThickness: .024,
    bevelSize: .021,
    bevelSegments: 3,
    curveSegments: 24
  });
  return s.rotateX(-Math.PI / 2), s.translate(0, 1.29, -.12), s;
}
function mM({
  p: e,
  guides: s,
  change: r
}) {
  const o = Lt(() => ({
      dna: uM(e.stage, e.primers === 1)
    }), [e.stage, e.primers]),
    a = Lt(() => ({
      block: hM()
    }), []),
    n = Ip(e.cycles, e.primers),
    i = [95, 55, 72],
    l = () => r("stage", (e.stage + 1) % 3);
  return t.jsx(Ra, {
    bench: !0,
    children: t.jsxs("group", {
      position: [.08, .15, 0],
      children: [t.jsxs("group", {
        position: [-1.93, 0, .1],
        rotation: [0, .08, 0],
        children: [t.jsx(Bt, {
          args: [3.3, 1.25, 2.73],
          position: [0, .64, 0],
          radius: .16,
          smoothness: 5,
          castShadow: !0,
          receiveShadow: !0,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#bfc8c8",
            roughness: .46,
            clearcoat: .12
          })
        }), t.jsx(Bt, {
          args: [3.1, .105, 2.52],
          position: [0, .104, 0],
          radius: .051,
          smoothness: 3,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#373e48",
            roughness: .57
          })
        }), t.jsx(Bt, {
          args: [2.9, .14, 2.16],
          position: [0, 1.23, -.12],
          radius: .05,
          smoothness: 3,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#414d55",
            metalness: .28,
            roughness: .37
          })
        }), t.jsx("mesh", {
          geometry: a.block,
          receiveShadow: !0,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#9ba8a8",
            metalness: .7,
            roughness: .34
          })
        }), p5.map(([c,, d], u) => t.jsxs("group", {
          position: [c, 1.405, d - .12],
          children: [t.jsxs("mesh", {
            rotation: [Math.PI / 2, 0, 0],
            children: [t.jsx("torusGeometry", {
              args: [.134, .013, 8, 32]
            }), t.jsx("meshPhysicalMaterial", {
              color: "#9ba4a6",
              metalness: .68,
              roughness: .34
            })]
          }), u < 4 && t.jsxs(t.Fragment, {
            children: [t.jsxs("mesh", {
              position: [0, .12, 0],
              children: [t.jsx("cylinderGeometry", {
                args: [.095, .034, .32, 36, 1, !0]
              }), t.jsx("meshPhysicalMaterial", {
                color: "#cce2df",
                transparent: !0,
                opacity: .61,
                depthWrite: !1,
                roughness: .21
              })]
            }), t.jsxs("mesh", {
              position: [0, .031, 0],
              children: [t.jsx("cylinderGeometry", {
                args: [.061, .034, .13, 26]
              }), t.jsx("meshPhysicalMaterial", {
                color: "#9dbfbb",
                transparent: !0,
                opacity: .72,
                roughness: .32
              })]
            }), t.jsxs("mesh", {
              position: [0, .285, 0],
              children: [t.jsx("cylinderGeometry", {
                args: [.115, .105, .047, 36]
              }), t.jsx("meshPhysicalMaterial", {
                color: u % 2 ? "#8caba9" : "#9bb4a4",
                roughness: .44
              })]
            })]
          })]
        }, u)), t.jsxs("group", {
          position: [0, 1.47, -1.18],
          rotation: [.74, 0, 0],
          children: [t.jsx(Bt, {
            args: [3.1, .235, 2.41],
            position: [0, .03, -1.16],
            radius: .12,
            smoothness: 4,
            castShadow: !0,
            children: t.jsx("meshPhysicalMaterial", {
              color: "#bdc8c6",
              roughness: .42
            })
          }), t.jsx(Bt, {
            args: [2.73, .06, 1.93],
            position: [0, -.093, -1.16],
            radius: .049,
            smoothness: 3,
            children: t.jsx("meshPhysicalMaterial", {
              color: "#637276",
              metalness: .54,
              roughness: .36
            })
          }), t.jsx(Bt, {
            args: [2.59, .045, 1.77],
            position: [0, -.134, -1.16],
            radius: .039,
            smoothness: 3,
            children: t.jsx("meshPhysicalMaterial", {
              color: "#8d9794",
              metalness: .63,
              roughness: .47
            })
          })]
        }), [-1.13, 1.13].map(c => t.jsxs("mesh", {
          position: [c, 1.48, -1.14],
          rotation: [0, 0, Math.PI / 2],
          children: [t.jsx("cylinderGeometry", {
            args: [.125, .125, .26, 32]
          }), t.jsx("meshPhysicalMaterial", {
            color: "#5b686d",
            metalness: .55,
            roughness: .4
          })]
        }, c)), t.jsx(Bt, {
          args: [1.85, .48, .055],
          position: [-.3, .77, 1.359],
          radius: .027,
          smoothness: 3,
          onClick: l,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#152d36",
            roughness: .23,
            clearcoat: .36
          })
        }), t.jsx(Bt, {
          args: [.29, .19, .052],
          position: [1.11, .85, 1.374],
          radius: .025,
          smoothness: 3,
          onClick: l,
          children: t.jsx("meshPhysicalMaterial", {
            color: "#6a9e91",
            roughness: .52
          })
        }), Array.from({
          length: 6
        }, (c, d) => t.jsxs("mesh", {
          position: [.74 + d * .105, .36, 1.355],
          children: [t.jsx("boxGeometry", {
            args: [.038, .14, .014]
          }), t.jsx("meshStandardMaterial", {
            color: "#465354",
            roughness: .7
          })]
        }, d)), s && t.jsxs(y, {
          at: [-.3, .77, 1.42],
          children: [i[e.stage], " °C · 循环 ", e.cycles]
        })]
      }), t.jsxs("group", {
        position: [2.1, 2.18, .17],
        children: [t.jsx(me, {
          geometry: o.dna,
          kind: "guard",
          onClick: l
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [.12, 1.12, .04],
            children: "单循环放大 · 观察快照"
          }), t.jsx(y, {
            at: [-1.64, .59, 0],
            children: "5′"
          }), t.jsx(y, {
            at: [1.62, .59, 0],
            children: "3′"
          }), t.jsx(y, {
            at: [-1.64, -.59, 0],
            children: "3′"
          }), t.jsx(y, {
            at: [1.62, -.59, 0],
            children: "5′"
          }), e.stage > 0 && e.primers === 1 && t.jsx(y, {
            at: [.08, .85, .16],
            children: e.stage === 2 ? "青色引物 · 金色为 3′ 端延伸" : "青色引物与模板互补结合"
          }), e.stage === 2 && e.primers === 1 && t.jsxs(t.Fragment, {
            children: [t.jsx(de, {
              from: [.43, .13, .18],
              to: [-.97, .13, .18],
              color: tu
            }), t.jsx(de, {
              from: [-.43, -.14, .18],
              to: [.97, -.14, .18],
              color: tu
            })]
          })]
        })]
      }), s && t.jsxs(t.Fragment, {
        children: [t.jsx(y, {
          at: [-1.66, 3.44, -.69],
          children: "热循环仪 · 开盖观察"
        }), t.jsx(y, {
          at: [2.06, 1.06, .22],
          children: n.value
        }), t.jsx(Ko, {
          label: "切换变性 / 退火 / 延伸",
          onClick: l
        })]
      })]
    })
  });
}
const Scene = mM;

export { Scene };
export default Scene;
