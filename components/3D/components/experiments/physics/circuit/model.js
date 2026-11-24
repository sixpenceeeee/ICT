// 仿真模型与实验配置：组装电路 (circuit)
import { $h, T0, _l, da } from "../../../_shared/runtime.js";

function vg(e, s, r) {
  const o = s >= 3;
  return {
    ...$h(e, 0, o && !!r),
    complete: o,
    conducting: o && !!r
  };
}
const Ln = e => vg(e.voltage, e.wires, e.closed);
export const experimentConfig = _l({
  id: "circuit",
  defaults: {
    voltage: 2.5,
    wires: 0,
    closed: 0
  },
  camera: [3, 4.5, 9],
  target: [-.3, 1.2, 0],
  model: "组装电路 · 端子连接",
  goal: "依次连接电源、开关和灯泡，形成完整串联回路",
  fields: [da("voltage", "电源电压", 1.5, 3, .1, "V"), T0("wires", "已接导线", ["未接线", "第 1 段完成", "第 2 段完成", "三段全部完成"]), T0("closed", "开关", ["断开", "闭合"])],
  presets: [{
    label: "从头组装",
    values: {
      voltage: 2.5,
      wires: 0,
      closed: 0
    }
  }, {
    label: "缺少回路",
    values: {
      voltage: 2.5,
      wires: 2,
      closed: 1
    }
  }, {
    label: "接好待合闸",
    values: {
      voltage: 2.5,
      wires: 3,
      closed: 0
    }
  }, {
    label: "点亮灯泡",
    values: {
      voltage: 2.5,
      wires: 3,
      closed: 1
    }
  }],
  steps: ["保持开关断开，点击电源 + 和开关左端，接上第一段", "点击开关右端和灯座 +，接上第二段", "点击灯座 − 和电源 −，接上返回导线", "点击开关闭合，观察灯泡；断开开关或拆下一段验证通断"],
  principle: "电源两极、用电器和闭合开关通过导线形成闭合回路时，才有持续电流。开关串联控制通断；白炽灯丝发热后电阻随温度上升，不是恒定电阻。",
  limitation: "引导式串联搭建，只支持指定的三段连接，不支持任意拓扑和短路。右侧接线状态是精确替代入口。灯泡采用与电功率实验相同的标定热平衡示例；理想导线和电源，不模拟升温暂态或断丝。",
  source: "https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel",
  result: e => ({
    title: "回路观察",
    value: Ln(e).complete ? e.closed ? "灯泡点亮" : "开关断开" : "导线未连成回路",
    details: [`已完成 ${e.wires}/3 段导线`, `电流 ${Ln(e).current.toFixed(3)} A · 灯泡电压 ${Ln(e).voltage.toFixed(2)} V`]
  }),
  observations: [{
    label: "回路完整",
    read: e => Ln(e).complete ? "是" : "否"
  }, {
    label: "电流/A",
    read: e => Ln(e).current.toFixed(4)
  }, {
    label: "灯泡功率/W",
    read: e => Ln(e).power.toFixed(4)
  }]
});

export { vg, Ln };
