// 3D 交互场景组件：原核细胞的结构 (bio-prokaryote)
import { $t, B, Bt, Eu, I, Jo, Ko, Oi, Tc, Wo, Xe, Yo, Zf, _i, et, j, js, oe, ot, ps, re, rt, sx, t, y, yo, ys } from "../../../_shared/runtime.js";

const Sr = {
  halfStraight: 1.28,
  capsule: [1.09, 1.022],
  wall: [1.012, .966],
  membrane: [.956, .933],
  cytoplasm: .918,
  flagellumRoot: 2.37
};
const Ot = e => {
  const s = Math.sin(e * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};
function Hd(e) {
  const s = [],
    o = Sr.halfStraight;
  for (let a = 0; a <= 24; a++) {
    const n = a / 24 * Math.PI / 2;
    s.push({
      x: -o - e * Math.cos(n),
      r: e * Math.sin(n)
    });
  }
  for (let a = 1; a <= 40; a++) s.push({
    x: -o + a / 40 * o * 2,
    r: e
  });
  for (let a = 1; a <= 24; a++) {
    const n = (1 - a / 24) * Math.PI / 2;
    s.push({
      x: o + e * Math.cos(n),
      r: e * Math.sin(n)
    });
  }
  return s;
}
function fc(e, s) {
  return 1 + .006 * Math.sin(e * 4.1 + s * 3) + .004 * Math.cos(e * 7.2 - s * 5);
}
function Wd(e, s = !1, r = Math.PI, o = Math.PI, a = "#abc3b5") {
  const n = Hd(e),
    i = [],
    l = [],
    c = [],
    d = [],
    u = new B(a),
    h = 80;
  for (let f = 0; f < n.length; f++) for (let x = 0; x <= h; x++) {
    const p = r + x / h * o,
      {
        x: g,
        r: b
      } = n[f],
      v = fc(g, p),
      M = u.clone().multiplyScalar(.98 + .025 * Math.sin(g * 3.3 + p * 4));
    i.push(g, b * Math.cos(p) * v, b * Math.sin(p) * v), l.push(f / (n.length - 1), x / h), d.push(M.r, M.g, M.b);
  }
  for (let f = 0; f < n.length - 1; f++) for (let x = 0; x < h; x++) {
    const p = f * (h + 1) + x,
      g = p + 1,
      b = p + h + 2,
      v = p + h + 1;
    s ? c.push(p, b, g, p, v, b) : c.push(p, g, b, p, b, v);
  }
  const m = new Xe();
  return m.setAttribute("position", new re(i, 3)), m.setAttribute("uv", new re(l, 2)), m.setAttribute("color", new re(d, 3)), m.setIndex(c), m.computeVertexNormals(), m;
}
function xc(e) {
  const s = e.map(o => o.index ? o.toNonIndexed() : o),
    r = Tc(s, !1);
  if (s.forEach(o => o.dispose()), e.forEach((o, a) => {
    o !== s[a] && o.dispose();
  }), !r) throw new Error("Prokaryote geometry attribute mismatch");
  return r;
}
function F1(e, s, r) {
  const o = Wd(e, !1, Math.PI, Math.PI, r),
    a = Wd(s, !0, Math.PI, Math.PI, r),
    n = Hd(e),
    i = Hd(s),
    l = [],
    c = [],
    d = [],
    u = [],
    h = new B(r).multiplyScalar(1.08);
  for (const f of [Math.PI, Math.PI * 2]) {
    const x = l.length / 3;
    for (let p = 0; p < n.length; p++) for (let g = 0; g <= 4; g++) {
      const b = g / 4,
        v = n[p].x * (1 - b) + i[p].x * b,
        M = n[p].r * (1 - b) + i[p].r * b,
        S = n[p].r * Math.cos(f) * fc(n[p].x, f) * (1 - b) + i[p].r * Math.cos(f) * fc(i[p].x, f) * b,
        P = .98 + .065 * Math.sin(Math.PI * b) - .09 * b + .028 * Math.sin(v * 24 + b * 3);
      l.push(v, S, M * Math.sin(f) + (e - s) * .23 * Math.sin(b * Math.PI)), c.push(p / (n.length - 1), b), d.push(h.r * P, h.g * P, h.b * P);
    }
    for (let p = 0; p < n.length - 1; p++) for (let g = 0; g < 4; g++) {
      const b = x + p * 5 + g;
      f === Math.PI ? u.push(b, b + 5, b + 6, b, b + 6, b + 1) : u.push(b, b + 6, b + 5, b, b + 1, b + 6);
    }
  }
  const m = new Xe();
  return m.setAttribute("position", new re(l, 3)), m.setAttribute("uv", new re(c, 2)), m.setAttribute("color", new re(d, 3)), m.setIndex(u), m.computeVertexNormals(), xc([o, a, m]);
}
function Ub() {
  return Wd(Sr.cytoplasm, !1, 0, Math.PI * 2, "#9eb8ad");
}
function Bb(e, s = 0) {
  const r = Math.max(0, Math.abs(e.x) - Sr.halfStraight);
  return r * r + e.y * e.y + e.z * e.z < (Sr.cytoplasm - s) ** 2;
}
function B0(e, s, r, o, a) {
  const n = e instanceof ot && e.closed,
    i = e.computeFrenetFrames(s, n),
    l = [],
    c = [],
    d = [],
    u = [],
    h = new B(a);
  for (let b = 0; b <= s; b++) {
    const v = b / s,
      M = e.getPointAt(v),
      S = o(v),
      P = h.clone().multiplyScalar(n ? .94 + .065 * Math.sin(v * Math.PI * 10) + .025 * Math.sin(v * Math.PI * 34) : .94 + .08 * Math.sin(v * 29) + .025 * Math.sin(v * 119));
    for (let A = 0; A <= r; A++) {
      const T = A / r * Math.PI * 2,
        F = M.clone().addScaledVector(i.normals[b], Math.cos(T) * S).addScaledVector(i.binormals[b], Math.sin(T) * S);
      l.push(F.x, F.y, F.z), c.push(v, A / r), u.push(P.r, P.g, P.b);
    }
  }
  for (let b = 0; b < s; b++) for (let v = 0; v < r; v++) {
    const M = b * (r + 1) + v;
    d.push(M, M + 1, M + r + 1, M + 1, M + r + 2, M + r + 1);
  }
  const m = new Xe();
  m.setAttribute("position", new re(l, 3)), m.setAttribute("uv", new re(c, 2)), m.setAttribute("color", new re(u, 3)), m.setIndex(d), m.computeVertexNormals();
  const f = m.getAttribute("normal"),
    x = new I(),
    p = new I(),
    g = (b, v) => {
      x.fromBufferAttribute(f, b).add(p.fromBufferAttribute(f, v)).normalize(), f.setXYZ(b, x.x, x.y, x.z), f.setXYZ(v, x.x, x.y, x.z);
    };
  for (let b = 0; b <= s; b++) g(b * (r + 1), b * (r + 1) + r);
  if (n) for (let b = 0; b <= r; b++) g(b, s * (r + 1) + b);
  return m;
}
function $b() {
  const e = [];
  for (let o = 0; o < 18; o++) {
    const a = o / 18 * Math.PI * 2,
      n = o * 13 + 71,
      i = a * 2 + .7 * Math.sin(a * 3) + .5 * Ot(n + 5),
      l = new I(1.13 * Math.cos(a) + .09 * (Ot(n + 3) - .5), .13 * Math.sin(a) + .09 * (Ot(n + 4) - .5), .17 * Math.sin(a * 2) + .04),
      c = new I(.2 * Math.sin(a + 1), Math.cos(i), Math.sin(i)).normalize(),
      d = new I(1, 0, 0).cross(c).normalize(),
      u = c.clone().cross(d),
      h = .24 + .23 * Ot(n),
      m = .085 + .05 * Ot(n + 1),
      f = .65 + 1.7 * Ot(n + 2);
    for (let x = 0; x < 88; x++) {
      const p = x / 87,
        g = Math.sin(p * Math.PI),
        b = g * Math.PI * 2 * f + .7 * Math.sin(g * 5 + o),
        v = m * Math.cos(p * Math.PI) * (1 + .24 * Math.sin(g * 8 + o));
      e.push(l.clone().addScaledVector(c, h * g).addScaledVector(d, v * Math.cos(b) + .075 * g * Math.sin(g * 4 + o)).addScaledVector(u, v * Math.sin(b) + .07 * g * Math.sin(g * 5 + o * .8)));
    }
  }
  for (let o = 0; o < 3; o++) {
    const a = new ot(e, !0, "centripetal").getSpacedPoints(1440).slice(0, -1);
    e.splice(0, e.length, ...a);
    for (let n = 0; n < 32; n++) for (let i = 0; i < e.length; i++) for (let l = i + 5; l < e.length; l++) {
      if (e.length - l + i < 5) continue;
      const c = e[i],
        d = e[l],
        u = c.x - d.x,
        h = c.y - d.y,
        m = c.z - d.z,
        f = u * u + h * h + m * m;
      if (f < .072 ** 2 && f > 1e-12) {
        const x = Math.sqrt(f),
          p = (.072 - x) * .4 / x;
        c.x += u * p, c.y += h * p, c.z += m * p, d.x -= u * p, d.y -= h * p, d.z -= m * p;
      }
    }
  }
  let s = 0,
    r = -2;
  for (let o = 0; o < e.length; o++) {
    const a = e[o].clone().sub(e[(o + e.length - 1) % e.length]).normalize(),
      n = e[(o + 1) % e.length].clone().sub(e[o]).normalize(),
      i = a.dot(n);
    i > r && (r = i, s = o);
  }
  return new ot([...e.slice(s), ...e.slice(0, s)], !0, "centripetal");
}
function Hb() {
  const e = $b(),
    s = 2880,
    r = e.computeFrenetFrames(s, !0),
    o = [];
  for (const a of [-1, 1]) {
    const n = [];
    for (let l = 0; l < s; l++) {
      const c = l / s,
        d = c * Math.PI * 2 * 132 + .48 * Math.sin(c * Math.PI * 14),
        u = .0086 * (1 + .17 * Math.sin(c * Math.PI * 10)),
        h = e.getPointAt(c);
      n.push(h.addScaledVector(r.normals[l], Math.cos(d) * u * a).addScaledVector(r.binormals[l], Math.sin(d) * u * a));
    }
    const i = new ot(n, !0, "centripetal");
    o.push(B0(i, s, 5, l => .0063 * (1 + .19 * Math.sin(l * Math.PI * 18) + .09 * Math.sin(l * Math.PI * 54)), a > 0 ? "#655286" : "#79789e"));
  }
  return xc(o);
}
function Wb(e = 620) {
  const s = [];
  for (let r = 0; s.length < e && r < 3e4; r++) {
    const o = new I((Ot(r * 7) - .5) * 4.38, (Ot(r * 7 + 1) - .5) * 1.64, -.8 + Ot(r * 7 + 2) * .92);
    if (!Bb(o, .1) || o.x * o.x / 2.1 + o.y * o.y / .26 + o.z * o.z / .24 < 1 && Ot(r * 19 + 3) < .8) continue;
    const n = .55 + .18 * Math.sin(o.x * 4 + o.z * 3) * Math.cos(o.y * 5 - o.z * 2) + .18 * Math.min(1, Math.abs(o.x) / 1.8);
    if (Ot(r * 19 + 8) > n) continue;
    const i = .021 + Ot(r * 19 + 4) ** 1.5 * .025;
    s.some(l => (o.x - l.position[0]) ** 2 + (o.y - l.position[1]) ** 2 + (o.z - l.position[2]) ** 2 < (i + l.scale) ** 2) || s.push({
      position: [o.x, o.y, o.z],
      scale: i,
      rotation: [Ot(r * 7 + 5) * 6.28, Ot(r * 7 + 6) * 6.28, Ot(r * 7 + 7) * 6.28],
      color: ["#b0b49a", "#a6b29c", "#9da98c", "#b9b298"][r % 4]
    });
  }
  return s;
}
function Vb(e, s = !1) {
  const r = new ys().setFromEuler(new _i(...e.rotation)),
    o = new I(...e.position),
    a = e.scale;
  s && o.add(new I(0, a * .7, a * .4).applyQuaternion(r));
  const n = .91 + .18 * Ot(e.position[0] * 18 + e.position[1] * 23);
  return new Wo().compose(o, r, new I(a * (s ? .65 : 1) * n, a * (s ? .55 : .8) / n, a * (s ? .62 : .82)));
}
function i2(e = !1) {
  const s = new Zf(1, 1),
    r = s.getAttribute("position"),
    o = s.getAttribute("normal");
  for (let a = 0; a < r.count; a++) {
    const n = r.getX(a),
      i = r.getY(a),
      l = r.getZ(a),
      c = 1 + .065 * Math.sin(n * 5 + i * 3) * Math.cos(l * 4) + (e ? .055 : .095) * Math.sin(i * 3 - l * 2);
    r.setXYZ(a, n * c * (e ? 1.05 : 1), i * c * (e ? .9 : 1), l * c);
    const d = new I(n, i / (e ? .9 : 1), l).normalize();
    o.setXYZ(a, d.x, d.y, d.z);
  }
  return s;
}
function Yb() {
  const e = new ot([new I(0, 0, 0), new I(.12, .015, 0), new I(.27, .12, -.03), new I(.43, .19, -.07)]),
    s = [];
  for (let r = 0; r <= 150; r++) {
    const o = r / 150,
      a = o * Math.PI * 6.1 + .48 * Math.sin(o * 4.2),
      n = Math.sin(Math.min(1, o * 2.7) * Math.PI / 2),
      i = .06 + .19 * n,
      l = .05 + .27 * n;
    s.push(new I(.43 + o * 2.6 + .065 * n * Math.sin(a), .19 + .15 * Math.sin(o * 2.8) + i * Math.sin(a), -.12 + .42 * Math.sin(o * 1.8) + l * Math.cos(a)));
  }
  return s[0].copy(e.getPoint(1)), s[1].copy(s[0]).addScaledVector(e.getTangent(1), .022), {
    hook: e,
    flag: new ot(s, !1, "centripetal")
  };
}
function Xb() {
  const e = [];
  for (let i = 0; i < 86; i++) {
    const l = (Ot(i * 4) - .5) * 4.05,
      c = Math.PI + Ot(i * 4 + 1) * Math.PI,
      d = Math.sqrt(Math.max(.01, Sr.capsule[0] ** 2 - Math.max(0, Math.abs(l) - Sr.halfStraight) ** 2)),
      u = fc(l, c),
      h = new I(l, d * Math.cos(c) * u, d * Math.sin(c) * u),
      m = new I((Ot(i + 30) - .5) * .8, Math.cos(c), Math.sin(c)).normalize(),
      f = new I(Ot(i + 70) - .5, .4 * Math.sin(i), .4 * Math.cos(i)).normalize(),
      x = .22 + Ot(i * 4 + 2) ** 1.3 * .55,
      p = .035 + .11 * Ot(i + 90),
      g = new ot([h, h.clone().addScaledVector(m, x * .32), h.clone().addScaledVector(m, x * .72).addScaledVector(f, p * .5), h.clone().addScaledVector(m, x).addScaledVector(f, p)]);
    e.push(B0(g, 14, 6, b => (.0075 + .004 * Ot(i)) * (1 - .52 * b), "#a7b9b3"));
  }
  const s = Sr.flagellumRoot,
    {
      hook: r,
      flag: o
    } = Yb(),
    a = [];
  for (const i of [-.14, -.065, .005]) {
    const l = new sx(.065, .011, 7, 28);
    l.rotateY(Math.PI / 2), l.translate(s + i, 0, 0);
    const c = l.getAttribute("position"),
      d = [],
      u = new B("#b2b9a5");
    for (let h = 0; h < c.count; h++) d.push(u.r, u.g, u.b);
    l.setAttribute("color", new re(d, 3)), a.push(l);
  }
  const n = new ot([new I(s - .18, 0, 0), new I(s + .01, 0, 0)]);
  return a.push(B0(n, 8, 10, () => .024, "#a6ae95")), {
    fimbriae: xc(e),
    hook: B0(r, 48, 10, i => .023 * (1 - i * .2), "#b8b89f"),
    flagellum: B0(o, 420, 8, i => .0175 * (1 - .42 * i) * (1 + .055 * Math.sin(i * 18)), "#bdc5af"),
    basal: xc(a)
  };
}
function Zb() {
  return {
    capsule: F1(...Sr.capsule, "#a9c5bb"),
    wall: F1(...Sr.wall, "#aaa27c"),
    membrane: F1(...Sr.membrane, "#6e9886"),
    cytoplasm: Ub(),
    dna: Hb(),
    ...Xb()
  };
}
const l2 = `
 float bioHash(vec3 p){p=fract(p*.3183099+vec3(.11,.37,.23));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float bioNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(bioHash(i),bioHash(i+vec3(1,0,0)),f.x),mix(bioHash(i+vec3(0,1,0)),bioHash(i+vec3(1,1,0)),f.x),f.y),mix(mix(bioHash(i+vec3(0,0,1)),bioHash(i+vec3(1,0,1)),f.x),mix(bioHash(i+vec3(0,1,1)),bioHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
`;
function qb() {
  const s = new Uint8Array(262144);
  for (let o = 0; o < 256; o++) for (let a = 0; a < 256; a++) {
    const n = a / 256 * Math.PI * 2,
      i = o / 256 * Math.PI * 2,
      l = .35 * Math.sin(n * 13 + Math.sin(i * 9)) + .2 * Math.cos(i * 27 + Math.sin(n * 7)) + .11 * Math.sin(n * 67 + i * 31),
      c = Math.round(128 + 56 * l),
      d = (o * 256 + a) * 4;
    s.set([c, c, c, 255], d);
  }
  const r = new Jo(s, 256, 256, yo);
  return r.wrapS = r.wrapT = Yo, r.minFilter = Oi, r.magFilter = $t, r.generateMipmaps = !0, r.needsUpdate = !0, r;
}
function Jb() {
  const e = j.useMemo(() => {
    const s = qb(),
      r = {
        value: 0
      };
    function o(m, f) {
      const x = new ps({
        vertexColors: !0,
        roughness: m,
        metalness: 0,
        bumpMap: s,
        bumpScale: f,
        specularIntensity: .3,
        envMapIntensity: .6,
        clearcoat: .035,
        clearcoatRoughness: .5,
        ior: 1.36
      });
      return x.onBeforeCompile = p => {
        p.vertexShader = p.vertexShader.replace("#include <common>", `#include <common>
varying vec3 vBioLocal;`).replace("#include <begin_vertex>", `#include <begin_vertex>
vBioLocal=position;`), p.fragmentShader = p.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vBioLocal;
` + l2).replace("#include <color_fragment>", `#include <color_fragment>
      float bioMottle=bioNoise(vBioLocal*5.1)*.66+bioNoise(vBioLocal*17.3)*.34;
      diffuseColor.rgb*=.92+.14*bioMottle;`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;", `vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
      float bioWrap=pow(1.-abs(dot(normal,geometryViewDir)),2.0);
      outgoingLight+=diffuseColor.rgb*(.018+.045*bioWrap);`);
      }, x.customProgramCacheKey = () => `prok-tissue-180-${m}`, x;
    }
    const a = o(.34, .0019);
    a.transparent = !0, a.opacity = .34, a.depthWrite = !1, a.transmission = .14, a.thickness = .14, a.attenuationColor = new B("#b0d2c5"), a.attenuationDistance = 1.8, a.specularIntensity = .46;
    const n = o(.68, .0035),
      i = o(.43, .001),
      l = o(.44, 45e-5),
      c = o(.55, .001);
    l.specularIntensity = .43, l.envMapIntensity = .77, i.specularIntensity = .43, i.clearcoat = .12;
    const d = o(.61, 8e-4);
    d.vertexColors = !1;
    const u = d.onBeforeCompile;
    d.onBeforeCompile = (m, f) => {
      u(m, f), m.uniforms.uBioTime = r, m.vertexShader = m.vertexShader.replace("#include <common>", `#include <common>
uniform float uBioTime;varying float vRiboDepth;`).replace("#include <begin_vertex>", `#include <begin_vertex>
    vRiboDepth=.5;
    #ifdef USE_INSTANCING
     vec3 bioSeed=instanceMatrix[3].xyz;
     vRiboDepth=clamp((bioSeed.z+.8)/1.6,0.,1.);
     transformed+=.04*vec3(sin(uBioTime*.25+bioSeed.x*12.),sin(uBioTime*.31+bioSeed.y*19.),cos(uBioTime*.23+bioSeed.z*13.));
    #endif`), m.fragmentShader = m.fragmentShader.replace("#include <common>", `#include <common>
varying float vRiboDepth;`).replace("#include <color_fragment>", `#include <color_fragment>
    diffuseColor.rgb=mix(diffuseColor.rgb*.73,diffuseColor.rgb,vRiboDepth);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.30,.23),.15*(1.-vRiboDepth));`);
    }, d.customProgramCacheKey = () => "prok-ribosome-soft-subunits-r180";
    const h = new js({
      transparent: !0,
      depthWrite: !1,
      side: Eu,
      uniforms: {
        uTime: r,
        uColor: {
          value: new B("#93b8aa")
        }
      },
      vertexShader: `
    varying vec3 vLocal;varying vec3 vView;varying vec3 vNormal;varying vec3 vLocalCamera;
    void main(){vLocal=position;vLocalCamera=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;vec4 p=modelViewMatrix*vec4(position,1.);vView=-p.xyz;vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*p;}
   `,
      fragmentShader: `
    uniform float uTime;uniform vec3 uColor;varying vec3 vLocal;varying vec3 vView;varying vec3 vNormal;varying vec3 vLocalCamera;
    ${l2}
    void main(){
     float rim=pow(1.-abs(dot(normalize(vNormal),normalize(vView))),2.0);
     vec3 ray=normalize(vLocal-vLocalCamera);float density=0.;float tint=0.;
     // Short, bounded integration through the existing cellular observation
     // volume. Subtle concentration texture, not extra membrane organelles.
     for(int step=0;step<10;step++){
      vec3 p=vLocal+ray*(.07+float(step)*.18);
      float radial=length(vec3(max(abs(p.x)-1.28,0.),p.y,p.z));
      float inside=1.-smoothstep(.84,.918,radial),n=bioNoise(p*7.3+vec3(0.,uTime*.005,0.));
      density+=inside*(.005+.023*smoothstep(.36,.78,n));tint+=inside*n*.055;
     }
     float fine=bioNoise(vLocal*29.);
     vec3 color=uColor*(.67+tint*.25)+vec3(.1,.14,.11)*rim;
     float alpha=clamp(density+.035*rim+.008*fine,.0,.23);
     gl_FragColor=vec4(color,alpha);
     #include <tonemapping_fragment>
     #include <colorspace_fragment>
    }
   `
    });
    return {
      grain: s,
      clock: r,
      capsule: a,
      wall: n,
      membrane: i,
      dna: l,
      appendage: c,
      ribosome: d,
      cytoplasm: h
    };
  }, []);
  return j.useEffect(() => () => {
    for (const s of Object.values(e)) "dispose" in s && s.dispose();
  }, [e]), e;
}
function zo({
  geometry: e,
  material: s,
  onClick: r,
  translucent: o = !1
}) {
  return t.jsx("mesh", {
    geometry: e,
    material: s,
    dispose: null,
    renderOrder: o ? 4 : 0,
    onUpdate: a => {
      o || a.layers.enable(1);
    },
    onClick: r ? a => {
      a.stopPropagation(), r();
    } : void 0
  });
}
function Qb({
  material: e,
  onClick: s
}) {
  const r = j.useRef(null),
    o = j.useRef(null),
    a = j.useMemo(() => Wb(), []),
    n = j.useMemo(() => ({
      large: i2(),
      small: i2(!0)
    }), []);
  j.useEffect(() => () => {
    n.large.dispose(), n.small.dispose();
  }, [n]), j.useLayoutEffect(() => {
    for (const [l, c] of [[r.current, !1], [o.current, !0]]) l && (a.forEach((d, u) => {
      l.setMatrixAt(u, Vb(d, c)), l.setColorAt(u, new B(d.color));
    }), l.instanceMatrix.needsUpdate = !0, l.instanceColor && (l.instanceColor.needsUpdate = !0), l.computeBoundingSphere(), l.layers.enable(1));
  }, [a]);
  const i = l => {
    l.stopPropagation(), s();
  };
  return t.jsxs(t.Fragment, {
    children: [t.jsx("instancedMesh", {
      ref: r,
      args: [n.large, e, a.length],
      dispose: null,
      onClick: i
    }), t.jsx("instancedMesh", {
      ref: o,
      args: [n.small, e, a.length],
      dispose: null,
      onClick: i
    })]
  });
}
function ev() {
  const e = j.useRef(!1);
  return j.useEffect(() => {
    const s = window.matchMedia("(prefers-reduced-motion: reduce)"),
      r = () => {
        e.current = s.matches;
      };
    return r(), s.addEventListener("change", r), () => s.removeEventListener("change", r);
  }, []), e;
}
function tv({
  p: e,
  guides: s,
  change: r
}) {
  const o = j.useMemo(Zb, []),
    a = Jb(),
    n = j.useRef(null),
    i = ev(),
    {
      gl: l
    } = rt();
  j.useRef({
    seconds: 0,
    frames: [],
    count: 0
  }), j.useRef({
    key: "",
    seconds: 0
  });
  const [c, d] = j.useState(!1);
  j.useLayoutEffect(() => {}, [e.part, e.spread, l]), j.useEffect(() => () => Object.values(o).forEach(m => m.dispose()), [o]);
  const u = e.spread / 100,
    h = m => e.part === 0 || e.part === m;
  return oe((m, f) => {
    !document.hidden && !i.current && !c && (a.clock.value += Math.min(f, .04)), n.current && (n.current.rotation.x = a.clock.value * .23);
  }), oe((m, f) => {}, 2), t.jsxs(t.Fragment, {
    children: [t.jsxs("group", {
      position: [.2, .18, 0],
      children: [t.jsx(Bt, {
        args: [8.9, .11, 3.05],
        radius: .055,
        smoothness: 4,
        receiveShadow: !0,
        children: t.jsx("meshPhysicalMaterial", {
          color: "#1b2e38",
          roughness: .58,
          metalness: .18,
          specularIntensity: .3
        })
      }), t.jsx(Bt, {
        args: [8.65, .014, 2.81],
        position: [0, .065, 0],
        radius: .006,
        smoothness: 3,
        children: t.jsx("meshPhysicalMaterial", {
          color: "#253d46",
          roughness: .65,
          metalness: .13
        })
      })]
    }), t.jsxs("group", {
      position: [-.68, 2.5, 0],
      children: [h(1) && t.jsxs(t.Fragment, {
        children: [t.jsxs(et, {
          at: [-u * .26, u * 1.35, -u * 2.5],
          children: [t.jsx(zo, {
            geometry: o.capsule,
            material: a.capsule,
            translucent: !0,
            onClick: () => r("part", 1)
          }), s && t.jsx(y, {
            at: [.65, 1.35, 0],
            children: "荚膜 / 壁 / 膜：三层包被"
          })]
        }), t.jsxs(et, {
          at: [-u * .13, u * .65, -u * 1.25],
          children: [t.jsx(zo, {
            geometry: o.wall,
            material: a.wall,
            onClick: () => r("part", 1)
          }), s && u > .15 && t.jsx(y, {
            at: [-2.35, .15, .25],
            children: "细胞壁 · 连续支撑层"
          })]
        }), t.jsx(zo, {
          geometry: o.membrane,
          material: a.membrane,
          onClick: () => r("part", 1)
        }), s && u > .15 && t.jsx(y, {
          at: [-1.9, -1.3, .25],
          children: "细胞膜 · 内侧边界"
        })]
      }), e.part === 0 && t.jsx(zo, {
        geometry: o.cytoplasm,
        material: a.cytoplasm,
        translucent: !0
      }), h(2) && t.jsxs(et, {
        at: [0, 0, u * .32],
        children: [t.jsx(zo, {
          geometry: o.dna,
          material: a.dna,
          onClick: () => r("part", 2)
        }), s && t.jsx(y, {
          at: [.4, .78, .65],
          children: "拟核 DNA · 无核膜"
        })]
      }), h(3) && t.jsxs(t.Fragment, {
        children: [t.jsx(Qb, {
          material: a.ribosome,
          onClick: () => r("part", 3)
        }), s && e.part === 3 && t.jsx(y, {
          at: [0, 1.25, .2],
          children: "核糖体 · 非膜性颗粒"
        })]
      }), h(4) && t.jsxs(t.Fragment, {
        children: [t.jsx(et, {
          at: [-u * .26, u * 1.35, -u * 2.5],
          children: t.jsx(zo, {
            geometry: o.fimbriae,
            material: a.appendage,
            onClick: () => r("part", 4)
          })
        }), t.jsx(zo, {
          geometry: o.basal,
          material: a.appendage
        }), t.jsxs("group", {
          ref: n,
          position: [Sr.flagellumRoot, 0, 0],
          children: [t.jsx(zo, {
            geometry: o.hook,
            material: a.appendage,
            onClick: () => r("part", 4)
          }), t.jsx(zo, {
            geometry: o.flagellum,
            material: a.appendage,
            onClick: () => r("part", 4)
          })]
        }), s && t.jsxs(t.Fragment, {
          children: [t.jsx(y, {
            at: [3.65, .82, 0],
            children: "鞭毛 · 本例具有"
          }), e.part === 4 && t.jsxs(t.Fragment, {
            children: [t.jsx(y, {
              at: [Sr.flagellumRoot, -.56, .38],
              children: "基体与钩部"
            }), t.jsx(y, {
              at: [-1.55, .85, .3],
              children: "菌毛 · 短而细"
            })]
          })]
        })]
      }), s && t.jsx(Ko, {
        label: u ? "合拢包被" : "展开细胞包被",
        onClick: () => r("spread", u ? 0 : 80),
        secondary: h(4) ? {
          label: c ? "继续鞭毛慢速示意" : "暂停鞭毛慢速示意",
          onClick: () => d(m => !m)
        } : void 0
      })]
    })]
  });
}
const Scene = tv;

export { Scene };
export default Scene;
