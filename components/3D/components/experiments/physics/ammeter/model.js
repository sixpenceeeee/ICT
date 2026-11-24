// 仿真模型与实验配置：练习使用电流表 (ammeter)
import { Xa, ft, io, lo } from "../../../_shared/runtime.js";

function kg(e, s, r, o, a = 1) {
  const n = r ? e / s * a : 0;
  return {
    current: n,
    overloaded: Math.abs(n) > o + 1e-9,
    reversed: n < 0,
    needle: Math.max(-.08, Math.min(1.04, n / o))
  };
}
const Za = e => kg(e.voltage, e.resistance, e.closed, e.range === 0 ? .6 : 3, e.reversed ? -1 : 1);
export const experimentConfig = lo({
  id: "ammeter",
  defaults: {
    voltage: 3,
    resistance: 10,
    closed: 0,
    range: 0,
    reversed: 0
  },
  camera: [3.5, 4, 8],
  target: [-.45, 1.1, 0],
  model: "直流电流表 · 串联测量",
  goal: "正确选择量程和接线极性，闭合开关读取电流",
  fields: [ft("voltage", "电源电压", 1.5, 6, .5, "V"), ft("resistance", "负载电阻", 2, 30, 1, "Ω"), Xa("closed", "开关状态", ["断开", "闭合"]), Xa("range", "电流表量程", ["0.6 A", "3 A"]), Xa("reversed", "接线极性", ["正向接线", "反向接线"])],
  presets: [{
    label: "正常读数",
    values: {
      voltage: 3,
      resistance: 10,
      closed: 1,
      range: 0,
      reversed: 0
    }
  }, {
    label: "小量程超限",
    values: {
      voltage: 6,
      resistance: 5,
      closed: 1,
      range: 0,
      reversed: 0
    }
  }, {
    label: "切换大量程",
    values: {
      voltage: 6,
      resistance: 5,
      closed: 1,
      range: 1,
      reversed: 0
    }
  }, {
    label: "观察反接",
    values: {
      voltage: 3,
      resistance: 10,
      closed: 1,
      range: 0,
      reversed: 1
    }
  }],
  steps: ["保持开关断开，确认电流表串联在回路中", "根据 I=U/R 估计电流，选择合适量程", "点击刀开关闭合，观察指针与刻度", "尝试超量程和反接，恢复正确设置并记录"],
  principle: "电流表与被测支路串联，电流从正接线柱流入。理想电阻回路闭合时 I=U/R。量程决定最大可读电流，不改变理想回路电流。",
  limitation: "回路已正确串联，不含自由接线。采用可调理想直流电源、恒定电阻和零内阻电流表，不模拟损坏和发热；超量程/反接时指针限位并提示，回路理论值不代表正常表读数。",
  source: io("21-4-dc-voltmeters-and-ammeters"),
  result: e => ({
    title: "测量状态",
    value: Za(e).overloaded ? "超量程" : Za(e).reversed ? "接线反向" : `${Za(e).current.toFixed(2)} A`,
    details: [`回路理论电流 ${Za(e).current.toFixed(2)} A`, `当前满量程 ${e.range ? 3 : .6} A`, e.closed ? "回路闭合" : "回路断开"]
  }),
  observations: [{
    label: "回路理论电流/A",
    read: e => Za(e).current.toFixed(3)
  }, {
    label: "读数有效性",
    read: e => Za(e).overloaded ? "超量程" : Za(e).reversed ? "反接" : "有效"
  }]
});

export { kg, Za };
