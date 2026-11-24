// 仿真模型与实验配置：斜面与顶板对小球的弹力 (elastic-incline)
import { Vn, ed, ki, sg, xf, yc } from "../../../_shared/runtime.js";

function fu(e, s, r) {
  const o = s * Math.PI / 180,
    a = e * sg,
    n = Math.max(0, -r),
    i = yc * n,
    l = (a + i) * Math.cos(o),
    c = (a + i) * Math.sin(o),
    d = l / yc,
    u = [-Math.sin(o), Math.cos(o)],
    h = [Math.cos(o), Math.sin(o)];
  return {
    weight: a,
    topCompression: n,
    topForce: i,
    normalForce: l,
    holdingForce: c,
    normalCompression: d,
    gap: Math.max(0, r),
    normal: u,
    tangent: h,
    normalDistance: ki - d,
    netX: l * u[0] + c * h[0],
    netY: l * u[1] + c * h[1] - a - i
  };
}
const Va = e => fu(e.mass / 1e3, e.angle, e.offset / 1e3);
export const experimentConfig = ed({
  id: "elastic-incline",
  defaults: {
    mass: 500,
    angle: 30,
    offset: 0
  },
  camera: [4.4, 4.2, 10.5],
  target: [-.3, 2, 0],
  model: "弹力 · 斜面与水平顶板",
  goal: "区分斜面的支持与水平顶板的接触，观察受压后各约束力的改变",
  fields: [Vn("mass", "球的质量", 100, 1e3, 50, "g"), Vn("angle", "斜面倾角", 15, 45, 1, "°"), Vn("offset", "顶板相对未变形球顶（负值压缩）", -6, 20, 1, "mm")],
  presets: [{
    label: "顶板刚好接触",
    values: {
      mass: 500,
      angle: 30,
      offset: 0
    }
  }, {
    label: "顶板留间隙",
    values: {
      mass: 500,
      angle: 30,
      offset: 20
    }
  }, {
    label: "顶板压缩 6 mm",
    values: {
      mass: 500,
      angle: 30,
      offset: -6
    }
  }, {
    label: "增大斜面倾角",
    values: {
      mass: 500,
      angle: 45,
      offset: 0
    }
  }],
  steps: ["辨认斜面、水平顶板与平行斜面的保持机构", "顶板刚好接触时，比较顶板 0 N 与非零斜面弹力", "竖直拖动顶板下压，观察法向力和约束拉力同步变化", "改变倾角与质量，记录各力，验证水平和竖直合力均为零"],
  principle: "水平顶板的接触弹力竖直向下；斜面的弹力垂直斜面。顶板无压缩时 N顶=0，斜面 N斜=mg cosθ。受到顶板压缩时 N顶=kδ，N斜=(mg+N顶)cosθ；平行斜面的约束拉力 T=(mg+N顶)sinθ 保持准静态平衡。",
  limitation: "球半径 8 cm，光滑斜面，两个接触面采用 k=1000 N/m 的单边线性柔顺近似；表面压平只表示接触压缩，不是实际球体材料解。成对侧向牵引通过球心轴传力，合力平行斜面且无额外法向分量，避免把球无约束地固定在斜面上。忽略摩擦、滚动、惯性和真实材料体积变化。",
  source: "https://openstax.org/books/physics/pages/5-4-inclined-planes",
  result: e => {
    const s = Va(e);
    return {
      title: `顶板：${xf(e.offset)}`,
      value: `顶板弹力 ${s.topForce.toFixed(2)} N`,
      details: [`斜面弹力 ${s.normalForce.toFixed(3)} N`, `平行斜面约束拉力 ${s.holdingForce.toFixed(3)} N`, `斜面等效压缩 ${(s.normalCompression * 1e3).toFixed(3)} mm`]
    };
  },
  observations: [{
    label: "顶板弹力/N",
    read: e => Va(e).topForce.toFixed(3)
  }, {
    label: "斜面弹力/N",
    read: e => Va(e).normalForce.toFixed(3)
  }, {
    label: "保持机构拉力/N",
    read: e => Va(e).holdingForce.toFixed(3)
  }, {
    label: "斜面等效压缩/mm",
    read: e => (Va(e).normalCompression * 1e3).toFixed(3)
  }, {
    label: "水平合力/N",
    read: e => Va(e).netX.toFixed(6)
  }, {
    label: "竖直合力/N",
    read: e => Va(e).netY.toFixed(6)
  }]
});

export { fu, Va };
