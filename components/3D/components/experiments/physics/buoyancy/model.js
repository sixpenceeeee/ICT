// 仿真模型与实验配置：探究浮力的大小与排开液体所受重力的关系 (buoyancy)
import { ft, h0, io, lo } from "../../../_shared/runtime.js";

function Ag(e, s, r, o) {
  const a = s * r,
    n = o * h0 * a,
    i = e * h0;
  return {
    displaced: a,
    buoyancy: n,
    weight: i,
    tension: Math.max(0, i - n),
    displacedMass: o * a
  };
}
const ia = e => Ag(e.mass / 1e3, e.volume / 1e6, e.immersion / 100, e.density);
export const experimentConfig = lo({
  id: "buoyancy",
  defaults: {
    mass: 800,
    volume: 200,
    immersion: 50,
    density: 1e3
  },
  camera: [4.5, 4.3, 9],
  target: [-.4, 1.95, 0],
  model: "浮力 · 阿基米德原理",
  goal: "逐渐浸入物块，比较重力减示数与排开液体的重力",
  fields: [ft("mass", "物体质量", 700, 1200, 50, "g"), ft("volume", "物体体积", 100, 500, 10, "cm³"), ft("immersion", "浸入体积比例", 0, 100, 1, "%"), ft("density", "液体密度", 800, 1300, 50, "kg/m³")],
  presets: [{
    label: "空气中",
    values: {
      immersion: 0
    }
  }, {
    label: "半浸入",
    values: {
      immersion: 50
    }
  }, {
    label: "完全浸没",
    values: {
      immersion: 100
    }
  }, {
    label: "盐水中浸没",
    values: {
      immersion: 100,
      density: 1200
    }
  }],
  steps: ["先将物块提出液面，记录重力示数", "向下拖动物块，让它部分浸入液体", "观察示数减少与右侧等效排液量", "完全浸没后记录，比较 G−F示 与 ρ液gV排"],
  principle: "F浮 = ρ液gV排 = G−F示。浮力等于排开液体的重力；同一液体中，浸入体积越大，浮力越大。",
  limitation: "准静态悬挂，g=9.81 m/s²；范围内物体始终比液体密。各组从装至溢流口、接水杯为空的状态重新开始；右杯展示该次浸入后的排液量，调参不是连续累计水流。不模拟水波、表面张力或流体阻力。",
  source: io("11-7-archimedes-principle"),
  result: e => ({
    title: "浮力与排液重力",
    value: `${ia(e).buoyancy.toFixed(3)} N`,
    details: [`重力 ${ia(e).weight.toFixed(3)} N − 示数 ${ia(e).tension.toFixed(3)} N`, `排开体积 ${(ia(e).displaced * 1e6).toFixed(0)} cm³`]
  }),
  observations: [{
    label: "重力/N",
    read: e => ia(e).weight.toFixed(3)
  }, {
    label: "测力计/N",
    read: e => ia(e).tension.toFixed(3)
  }, {
    label: "浮力/N",
    read: e => ia(e).buoyancy.toFixed(3)
  }, {
    label: "排液质量/g",
    read: e => (ia(e).displacedMass * 1e3).toFixed(2)
  }]
});

export { Ag, ia };
