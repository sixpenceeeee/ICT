// 仿真模型与实验配置：家庭电路中电流过大的原因 (household-current)
import { Vn, ed } from "../../../_shared/runtime.js";

const oo = Object.freeze({
  voltage: 220,
  lineResistance: .8,
  shortResistance: .05,
  tripThreshold: 16,
  powers: [2200, 1800, 100, 200]
});
function rg(e, s = !1, r = 1) {
  const o = e.reduce((f, x, p) => f + (x ? oo.powers[p] : 0), 0),
    a = o / oo.voltage ** 2,
    n = a + (s ? 1 / oo.shortResistance : 0),
    i = oo.voltage / (1 + oo.lineResistance * n),
    l = i * n,
    c = s ? "short" : l > oo.tripThreshold ? "overload" : "normal",
    d = c !== "normal",
    u = r === 1 && !d,
    h = u ? i : 0,
    m = oo.powers.map((f, x) => e[x] ? h * f / oo.voltage ** 2 : 0);
  return {
    nominalPower: o,
    applianceConductance: a,
    conductance: n,
    prospectiveVoltage: i,
    prospectiveCurrent: l,
    reason: c,
    needsTrip: d,
    energized: u,
    voltage: h,
    current: u ? l : 0,
    branches: m,
    appliancePower: h * h * a,
    prospectiveLineLoss: l ** 2 * oo.lineResistance,
    lineLoss: u ? l ** 2 * oo.lineResistance : 0
  };
}
const zn = (e, s, r) => ({
  ...Vn(e, s, 0, r.length - 1, 1, ""),
  options: r.map((o, a) => ({
    label: o,
    value: a
  }))
});
const na = e => rg([e.heater, e.kettle, e.light, e.fan], !!e.short, e.breaker);
export const experimentConfig = ed({
  id: "household-current",
  defaults: {
    heater: 0,
    kettle: 1,
    light: 1,
    fan: 0,
    short: 0,
    breaker: 1
  },
  camera: [3.8, 4.3, 12],
  target: [-.2, 2, 0],
  model: "家庭电路 · 并联负载与过电流",
  goal: "比较同时使用较多电器和短路两种情况，观察总电流与保护断开",
  fields: [zn("heater", "电热器 · 2200 W", ["关闭", "开启"]), zn("kettle", "电水壶 · 1800 W", ["关闭", "开启"]), zn("light", "照明 · 100 W", ["关闭", "开启"]), zn("fan", "风扇 · 200 W", ["关闭", "开启"]), zn("short", "故障支路", ["无短接", "低阻短接"]), zn("breaker", "总开关", ["手动断开", "试合闸", "保护断开"])],
  presets: [{
    label: "正常用电",
    values: {
      heater: 0,
      kettle: 1,
      light: 1,
      fan: 0,
      short: 0,
      breaker: 1
    }
  }, {
    label: "同时开启大负载",
    values: {
      heater: 1,
      kettle: 1,
      light: 1,
      fan: 1,
      short: 0,
      breaker: 1
    }
  }, {
    label: "短接故障",
    values: {
      heater: 0,
      kettle: 1,
      light: 1,
      fan: 0,
      short: 1,
      breaker: 1
    }
  }, {
    label: "故障清除待复位",
    values: {
      heater: 0,
      kettle: 1,
      light: 1,
      fan: 0,
      short: 0,
      breaker: 2
    }
  }],
  steps: ["点击各家电或其开关，比较并联支路与总电流", "同时开启大功率电器，观察过载判定及断开后的 0 A", "模拟低阻短接，比较试合闸预期电流与普通过载", "清除故障或减少负载，再点击总开关复位试合闸"],
  principle: "并联总电流等于各支路电流之和。用电器总功率增加会使总电流增大；短路是额外低电阻通路，电流受实际回路阻抗限制。导线发热功率 I²R 随电流平方增大，过电流保护断开后负载电流为零。",
  limitation: "220 V 交流有效值的电阻等效教学模型；各标称功率为示例，以 R=220²/P 定义恒定电阻，忽略风扇功率因数、启动电流和电压波形。公共回路 0.8 Ω、短接支路 0.05 Ω，使预期电流有限。16 A 仅为本例判定阈值，触发后锁定断开，不模拟真实热磁动作时间、分断能力或选择性。只显示供电回路关系，非完整家装接地/保护设计或施工接线图。",
  source: "https://openstax.org/books/university-physics-volume-2/pages/10-6-household-wiring-and-electrical-safety",
  result: e => {
    const s = na(e);
    return {
      title: "总回路状态",
      value: e.breaker === 0 ? "手动断开" : e.breaker === 2 || s.needsTrip ? "保护已断开" : `正常供电 ${s.current.toFixed(2)} A`,
      details: [s.energized ? `已合闸 · 各支路电流之和 ${s.current.toFixed(2)} A` : `合闸预期电流 ${s.prospectiveCurrent.toFixed(2)} A · 当前断开为 0 A`, s.reason === "short" ? "存在低阻短接支路" : s.reason === "overload" ? "总负载过大，超过本例 16 A 阈值" : "负载未超过本例阈值", `当前母线电压 ${s.voltage.toFixed(1)} V · 当前总电流 ${s.current.toFixed(2)} A`]
    };
  },
  observations: [{
    label: "预期合闸电流/A",
    read: e => na(e).prospectiveCurrent.toFixed(3)
  }, {
    label: "实际总电流/A",
    read: e => na(e).current.toFixed(3)
  }, {
    label: "实际母线电压/V",
    read: e => na(e).voltage.toFixed(3)
  }, {
    label: "实际电器功率/W",
    read: e => na(e).appliancePower.toFixed(2)
  }, {
    label: "实际线路耗散/W",
    read: e => na(e).lineLoss.toFixed(3)
  }, {
    label: "原因判定",
    read: e => na(e).reason === "short" ? "低阻短接" : na(e).reason === "overload" ? "负载过大" : "正常负载"
  }]
});

export { oo, rg, zn, na };
