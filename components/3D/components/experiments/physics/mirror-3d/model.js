// 仿真模型与实验配置：平面镜虚像的可见范围与观察位置 (mirror-3d)
import { Js } from "../../../_shared/runtime.js";

const Mc = Object.freeze([[0, .4, 0], [-.025, .29, .06], [.035, .24, -.045], [0, .16, 0], [.04, .34, .025]]);
const wc = Object.freeze([.02875, .0225, .0225, .0225, .0225]);
const pu = Object.freeze([0, .24, 0]);
function J9(e, s) {
  const r = o => [-e + o[0], o[1], s + o[2]];
  return {
    spheres: Mc.map((o, a) => ({
      center: r(o),
      radius: wc[a]
    })),
    rods: [...Mc.map(o => ({
      a: r(pu),
      b: r(o),
      radius: .003
    })), {
      a: r([0, .03, 0]),
      b: r([0, .16, 0]),
      radius: .00825
    }],
    boxes: [{
      center: r(pu),
      half: [.0175, .0175, .0175]
    }, {
      center: r([0, .015, 0]),
      half: [.055, .015, .06]
    }]
  };
}
const fa = (e, s) => e.reduce((r, o, a) => r + o * s[a], 0);
const li = (e, s) => e.map((r, o) => r - s[o]);
const Xl = (e, s, r) => Math.min(r, Math.max(s, e));
function K9(e, s, r, o) {
  const a = li(s, e),
    n = li(r, e),
    i = fa(a, a);
  if (i < 1e-20) return !1;
  const l = Xl(fa(n, a) / i, 1e-8, 1 - 1e-8),
    c = e.map((d, u) => d + l * a[u] - r[u]);
  return fa(c, c) < o * o - 1e-14;
}
function Q9(e, s, r, o) {
  const a = li(s, e),
    n = li(o, r),
    i = li(e, r),
    l = fa(a, a),
    c = fa(n, n),
    d = fa(a, n),
    u = fa(a, i),
    h = fa(n, i),
    m = l * c - d * d;
  let f = m > 1e-20 ? Xl((d * h - c * u) / m, 0, 1) : 0,
    x = c > 1e-20 ? (d * f + h) / c : 0;
  return x < 0 ? (x = 0, f = Xl(-u / l, 0, 1)) : x > 1 && (x = 1, f = Xl((d - u) / l, 0, 1)), i.reduce((p, g, b) => p + (g + f * a[b] - x * n[b]) ** 2, 0);
}
function ew(e, s, {
  center: r,
  half: o
}) {
  let a = 1e-8,
    n = 1 - 1e-8;
  for (let i = 0; i < 3; i++) {
    const l = e[i] - r[i],
      c = s[i] - e[i];
    if (Math.abs(c) < 1e-12) {
      if (Math.abs(l) >= o[i]) return !1;
      continue;
    }
    const d = (-o[i] - l) / c,
      u = (o[i] - l) / c;
    if (a = Math.max(a, Math.min(d, u)), n = Math.min(n, Math.max(d, u)), n <= a) return !1;
  }
  return !0;
}
function pf(e, s, r, o = -1) {
  return r.spheres.some((a, n) => n !== o && K9(e, s, a.center, a.radius)) || r.rods.some(a => Q9(e, s, a.a, a.b) < a.radius ** 2 - 1e-14) || r.boxes.some(a => ew(e, s, a));
}
function tw(e, s, r, o = .1, a = .6) {
  const n = [-e[0], e[1], e[2]],
    i = n[0] - s[0],
    l = e[0] < 0 && s[0] < 0 && Math.abs(i) > 1e-12,
    c = l ? n[0] / i : 0,
    d = [0, n[1] + c * (s[1] - n[1]), n[2] + c * (s[2] - n[2])],
    u = l && d[1] >= o - 1e-12 && d[1] <= a + 1e-12 && Math.abs(d[2]) <= r / 2 + 1e-12;
  return {
    object: e,
    image: n,
    eye: s,
    hit: d,
    visible: u,
    valid: l
  };
}
function lg(e, s, r, o, a, n) {
  const i = [-r, a, o],
    l = J9(e, s),
    c = Mc.map((d, u) => {
      const h = tw([-e + d[0] + wc[u] + 25e-5, d[1], s + d[2]], i, n),
        m = h.visible,
        f = m && (pf(h.object, h.hit, l, u) || pf(h.hit, i, l));
      return {
        ...h,
        aperture: m,
        blocked: f,
        visible: m && !f
      };
    });
  return {
    eye: i,
    rays: c,
    aperture: c.filter(d => d.aperture).length,
    blocked: c.filter(d => d.blocked).length,
    visible: c.filter(d => d.visible).length,
    total: c.length
  };
}
const bf = e => lg(e.distance / 100, e.objectZ / 100, e.eyeDistance / 100, e.eyeZ / 100, e.eyeHeight / 100, e.mirrorWidth / 100);
export const experimentConfig = {
  id: "mirror-3d",
  environment: "optical",
  defaults: {
    distance: 35,
    objectZ: 0,
    eyeDistance: 55,
    eyeZ: 40,
    eyeHeight: 40,
    mirrorWidth: 40
  },
  camera: [-8.5, 5.8, 8],
  target: [-.15, 1.5, 0],
  model: "三维平面镜 · 有限镜面与眼位",
  goal: "移动三维标志物和观察器，判断哪些标志点的光能经有限镜面进入眼睛",
  fields: [Js("distance", "物体中心距镜面", 20, 40, 1, "cm"), Js("objectZ", "物体横向位置", -20, 20, 1, "cm"), Js("eyeDistance", "眼位距镜面", 50, 80, 1, "cm"), Js("eyeZ", "眼位横向位置", -80, 80, 1, "cm"), Js("eyeHeight", "眼位高于台面", 20, 65, 1, "cm"), Js("mirrorWidth", "镜面宽度", 20, 60, 1, "cm")],
  presets: [{
    label: "正前方的遮挡",
    values: {
      distance: 35,
      objectZ: 0,
      eyeDistance: 55,
      eyeZ: 0,
      eyeHeight: 40,
      mirrorWidth: 40
    }
  }, {
    label: "侧移看清五点",
    values: {
      distance: 35,
      objectZ: 0,
      eyeDistance: 55,
      eyeZ: 20,
      eyeHeight: 40,
      mirrorWidth: 40
    }
  }, {
    label: "偏到镜面外侧",
    values: {
      distance: 35,
      objectZ: 0,
      eyeDistance: 55,
      eyeZ: 80,
      eyeHeight: 40,
      mirrorWidth: 20
    }
  }, {
    label: "增大镜面",
    values: {
      distance: 35,
      objectZ: 0,
      eyeDistance: 55,
      eyeZ: 60,
      eyeHeight: 40,
      mirrorWidth: 60
    }
  }],
  steps: ["辨认五个彩球朝镜一面的亮点及镜后对称虚像构造；镜面固定在尺40cm处", "拖动标志物底座，改变物距或横向位置", "拖动眼位，比较正前方被物体挡住的光路与侧移后的光路", "改变镜面宽度，分别比较镜框外与器材遮挡造成的不可见亮点并记录"],
  principle: "物点P关于镜面对称得到虚像P′；连接眼位E与P′，交点须落在实际镜面内，且P→镜面→E两段光路均未被器材挡住，光才能进入眼位。反射保持切向分量、反转法向分量；移动眼位不改变虚像位置。",
  limitation: "镜面高50cm、底边距台面10cm；只统计五个球面亮点，包含彩球、连杆、中心块及底座的几何遮挡，不能把点数比例当连续物体可见面积。连杆遮挡用同半径胶囊近似。半透明镜面及蓝色虚像是光路构造图，并非从眼位渲染的真实反射画面；未求解双眼、瞳孔大小或视场角。标尺仅参考中心位置，1m=4场景单位。",
  source: "https://openstax.org/books/college-physics-2e/pages/25-7-image-formation-by-mirrors",
  result: e => {
    const s = bf(e);
    return {
      title: "指定眼位可见球面亮点",
      value: `${s.visible} / ${s.total}`,
      details: [`镜面范围外 ${s.total - s.aperture} 点；被器材遮挡 ${s.blocked} 点`, `中心物距 = 像距 = ${e.distance} cm`, "正前方可能被物体挡住；侧移眼位不会改变虚像位置"]
    };
  },
  headers: ["物距/cm", "物体横向/cm", "眼距/cm", "眼横向/cm", "眼高/cm", "镜宽/cm", "可见亮点", "镜面外亮点", "被遮挡亮点", "亮点总数"],
  record: e => {
    const s = bf(e);
    return [e.distance, e.objectZ, e.eyeDistance, e.eyeZ, e.eyeHeight, e.mirrorWidth, s.visible, s.total - s.aperture, s.blocked, s.total].map(String);
  }
};

export { Mc, wc, pu, J9, fa, li, Xl, K9, Q9, ew, pf, tw, lg, bf };
