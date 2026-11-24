// 仿真模型与实验配置：比较上下两个接触面的滑动摩擦力 (friction-stack)
import { J1, K1, Rt, mn } from "../../../_shared/runtime.js";

function V5(e, s, r, o, a) {
  const n = e * mn,
    i = (e + s) * mn,
    l = r * n,
    c = o * i,
    d = l + c;
  return {
    topNormal: n,
    baseNormal: i,
    topFriction: l,
    baseFriction: c,
    topTension: l,
    pull: d,
    topHeat: l * a,
    baseHeat: c * a,
    inputWork: d * a,
    topNet: l - l,
    bottomNet: d - l - c
  };
}
const af = e => V5(e.topMass / 1e3, e.bottomMass / 1e3, e.topMu, e.baseMu, e.distance / 100);
export const experimentConfig = {
  id: "friction-stack",
  defaults: {
    topMass: 400,
    bottomMass: 600,
    topMu: .25,
    baseMu: .2,
    distance: 10
  },
  camera: [4.4, 4.2, 11],
  target: [.4, 1.35, 0],
  model: "滑动摩擦力（三）· 两层接触面分离测量",
  goal: "上木盒固定、下滑座匀速抽动，区分上界面摩擦与整组牵引力",
  fields: [Rt("topMass", "上木盒及配重", 200, 600, 100, "g"), Rt("bottomMass", "下空心滑座及配重", 300, 1e3, 100, "g"), Rt("topMu", "上界面 μk（给定）", .1, .5, .01, ""), Rt("baseMu", "底界面 μk（给定）", .1, .5, .01, ""), Rt("distance", "下滑座向右行程", 0, 20, 1, "cm")],
  presets: [{
    label: "两个界面",
    values: {
      topMass: 400,
      bottomMass: 600,
      topMu: .25,
      baseMu: .2,
      distance: 10
    }
  }, {
    label: "只改底界面",
    values: {
      topMass: 400,
      bottomMass: 600,
      topMu: .25,
      baseMu: .4,
      distance: 10
    }
  }, {
    label: "只改上界面",
    values: {
      topMass: 400,
      bottomMass: 600,
      topMu: .5,
      baseMu: .2,
      distance: 10
    }
  }, {
    label: "上层增重",
    values: {
      topMass: 600,
      bottomMass: 600,
      topMu: .25,
      baseMu: .2,
      distance: 10
    }
  }],
  steps: ["确认上木盒左端固定，下滑座右端由另一测力计牵引", "拖动下滑座或右牵引滑座，保持上木盒不动", "左表示数只对应上界面摩擦；右表示数要同时克服上、下两个界面", "先只改变底界面μk，再只改变上界面μk，比较两表示数变化"],
  principle: "上界面法向力N1=m上g，底界面N2=(m上+m下)g。上木盒的固定测力计T1=μ1N1；下滑座匀速时F=μ1N1+μ2N2。上下接触面互相施加等大反向摩擦力，但它们作用在不同物体上。输入功Fs分为两个界面的耗散。",
  limitation: K1 + "上木盒本体200g、下空心滑座本体300g，参数为含配重总质量。完整面接触的法向力分布未绘出，未模拟倾覆；当前质量/几何范围保持接触。μ1和μ2为独立给定值。1m=4场景单位。",
  source: J1,
  result: e => {
    const s = af(e);
    return {
      title: "下滑座所需总牵引力",
      value: `${s.pull.toFixed(3)} N`,
      details: [`上界面 ${s.topFriction.toFixed(3)} N；底界面 ${s.baseFriction.toFixed(3)} N`, `固定上表 ${s.topTension.toFixed(3)} N，不是总阻力`, `输入功 ${s.inputWork.toFixed(4)} J = 上耗散 ${s.topHeat.toFixed(4)} + 下耗散 ${s.baseHeat.toFixed(4)}`]
    };
  },
  headers: ["上质量/g", "下质量/g", "上μk", "底μk", "行程/cm", "上法向/N", "底法向/N", "上表/N", "右表/N", "上耗散/J", "底耗散/J"],
  record: e => {
    const s = af(e);
    return [e.topMass, e.bottomMass, e.topMu, e.baseMu, e.distance, s.topNormal.toFixed(4), s.baseNormal.toFixed(4), s.topTension.toFixed(4), s.pull.toFixed(4), s.topHeat.toFixed(5), s.baseHeat.toFixed(5)].map(String);
  }
};

export { V5, af };
