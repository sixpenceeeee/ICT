// 仿真模型与实验配置：滑动摩擦力与滚动摩擦力的比较 (rolling-friction)
import { Rt, mn } from "../../../_shared/runtime.js";

const rf = .04;
function Y5(e, s, r, o) {
  const a = e * mn,
    n = s * a,
    i = r * a;
  return {
    normal: a,
    sliding: n,
    rolling: i,
    ratio: n / i,
    slidingWork: n * o,
    rollingWork: i * o,
    wheelAngle: -o / rf,
    resistingMoment: i * rf
  };
}
const nf = e => Y5(e.mass / 1e3, e.mu, e.crr, e.distance / 100);
export const experimentConfig = {
  id: "rolling-friction",
  defaults: {
    mass: 1e3,
    mu: .3,
    crr: .02,
    distance: 20
  },
  camera: [4.3, 4.7, 11],
  target: [.3, 1.25, 0],
  model: "锁轮滑动与自由滚动 · 同负载同程",
  goal: "比较相同总质量下锁轮滑行和自由滚动所需的稳态牵引力与功",
  fields: [Rt("mass", "每辆车含配重总质量", 500, 1500, 100, "g"), Rt("mu", "锁轮滑动 μk（给定）", .15, .6, .01, ""), Rt("crr", "滚阻系数 Crr（给定）", .005, .05, .001, ""), Rt("distance", "共同前进行程", 0, 40, 1, "cm")],
  presets: [{
    label: "同质量同程",
    values: {
      mass: 1e3,
      mu: .3,
      crr: .02,
      distance: 20
    }
  }, {
    label: "质量减少一半",
    values: {
      mass: 500,
      mu: .3,
      crr: .02,
      distance: 20
    }
  }, {
    label: "增加滚动阻力",
    values: {
      mass: 1e3,
      mu: .3,
      crr: .05,
      distance: 20
    }
  }, {
    label: "相同行程加倍",
    values: {
      mass: 1e3,
      mu: .3,
      crr: .02,
      distance: 40
    }
  }],
  steps: ["辨认红色锁轮销；后排锁轮车滑动，前排自由轮车滚动", "拖动任一车或牵引滑座，两车保持相同前进行程", "比较两只测力计；观察锁轮不转、自由轮转角与行程对应", "改变给定滚阻系数或总质量，记录两种牵引力和功"],
  principle: "锁轮滑动取F滑=μkmg；自由滚动用给定无量纲Crr建立F滚=Crrmg的稳态等效模型。轮半径r时总阻力矩M=F滚r，滚动角θ=s/r，故Mθ=F滚s。滚动可以阻力较小，但Crr>0时仍消耗能量，不能称为无损。",
  limitation: "两车均规定匀速取样，不模拟启动与转动惯量；行程0是匀速取样原点，并非静止时仍有该阻力。Crr含轮胎形变及轴承等损耗的等效量，是教学给定值，不是材料实测曲线或接触滑动摩擦系数。两车本体均500g，轮半径4cm，未求各轮载荷分配。锁轮由理想联锁约束四轮，红销为状态标识。1m=4场景单位。",
  source: "https://ocw.tudelft.nl/course-readings/1-2-2-lecture-notes-sizing-of-the-ev-power-train/",
  result: e => {
    const s = nf(e);
    return {
      title: "自由滚动所需牵引力",
      value: `${s.rolling.toFixed(3)} N`,
      details: [`锁轮滑动 ${s.sliding.toFixed(3)} N；当前比值 ${s.ratio.toFixed(1)}`, `滚动耗散 ${s.rollingWork.toFixed(4)} J；滑动耗散 ${s.slidingWork.toFixed(4)} J`, `给定 Crr=${e.crr}，滚动不是零损耗`]
    };
  },
  headers: ["每车质量/g", "滑动μk", "滚阻Crr", "行程/cm", "滑动牵引/N", "滚动牵引/N", "滑动耗散/J", "滚动耗散/J", "自由轮转角/rad"],
  record: e => {
    const s = nf(e);
    return [e.mass, e.mu, e.crr, e.distance, s.sliding.toFixed(4), s.rolling.toFixed(4), s.slidingWork.toFixed(5), s.rollingWork.toFixed(5), s.wheelAngle.toFixed(4)].map(String);
  }
};

export { rf, Y5, nf };
