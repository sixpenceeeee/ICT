// 仿真模型与实验配置：小球与墙面、地面接触时的弹力 (elastic-contact)
import { Vn, ed, ki, sg, xf, yc } from "../../../_shared/runtime.js";

function og(e, s) {
  const r = Math.max(0, -s),
    o = yc * r,
    a = e * sg,
    n = a / yc;
  return {
    weight: a,
    wallForce: o,
    floorForce: a,
    pusherForce: o,
    wallCompression: r,
    floorCompression: n,
    gap: Math.max(0, s),
    centerX: ki + s,
    centerY: ki - n,
    netX: o - o,
    netY: a - a
  };
}
const Nn = e => og(e.mass / 1e3, e.offset / 1e3);
export const experimentConfig = ed({
  id: "elastic-contact",
  defaults: {
    mass: 500,
    offset: 0
  },
  camera: [3.4, 3.5, 8.4],
  target: [-.35, 1.65, 0],
  model: "弹力 · 墙面与地面接触",
  goal: "区分有间隙、刚好接触和受压接触，判断两个接触面上的弹力",
  fields: [Vn("mass", "球的质量", 100, 1e3, 50, "g"), Vn("offset", "未变形球面到墙（负值为压缩）", -10, 20, 1, "mm")],
  presets: [{
    label: "接触不挤压",
    values: {
      mass: 500,
      offset: 0
    }
  }, {
    label: "离墙 20 mm",
    values: {
      mass: 500,
      offset: 20
    }
  }, {
    label: "向墙压缩 6 mm",
    values: {
      mass: 500,
      offset: -6
    }
  }, {
    label: "质量加倍",
    values: {
      mass: 1e3,
      offset: 0
    }
  }],
  steps: ["默认球刚好接触左墙；比较墙面与地面的弹力", "水平拖动球离开墙面，确认间隙对应墙面弹力为零", "拖动球向左压缩，观察推杆力与墙面弹力", "改变质量，比较地面法向力与压缩量，记录三个接触状态"],
  principle: "弹力与接触面的形变有关，方向垂直接触面。仅在几何上接触不一定产生非零弹力。此模型地面支持力等于 mg；左墙压缩时 N墙=kδ，推杆提供相等反向的外力维持水平平衡。",
  limitation: "准静态、光滑接触，球半径 8 cm，线性单边接触刚度 k=1000 N/m 为教学参数。负间隙表示未变形球面侵入接触面的等效压缩量，渲染将受压球面压平；这不是实际橡胶球的赫兹接触或有限元材料解，也不声称体积守恒。推杆维持所选位置，不能省略其反向力；忽略摩擦、弹性迟滞和释放后的运动。",
  source: "https://openstax.org/books/university-physics-volume-1/pages/5-6-common-forces",
  result: e => {
    const s = Nn(e);
    return {
      title: xf(e.offset),
      value: `墙面弹力 ${s.wallForce.toFixed(2)} N`,
      details: [`地面弹力 ${s.floorForce.toFixed(3)} N = mg`, `地面等效压缩 ${(s.floorCompression * 1e3).toFixed(3)} mm`, `推杆向左 ${s.pusherForce.toFixed(2)} N · 水平合力为零`]
    };
  },
  observations: [{
    label: "墙面弹力/N",
    read: e => Nn(e).wallForce.toFixed(3)
  }, {
    label: "地面弹力/N",
    read: e => Nn(e).floorForce.toFixed(3)
  }, {
    label: "推杆力/N",
    read: e => Nn(e).pusherForce.toFixed(3)
  }, {
    label: "墙面等效压缩/mm",
    read: e => (Nn(e).wallCompression * 1e3).toFixed(3)
  }, {
    label: "地面等效压缩/mm",
    read: e => (Nn(e).floorCompression * 1e3).toFixed(3)
  }]
});

export { og, Nn };
